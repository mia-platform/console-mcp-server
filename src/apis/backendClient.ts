// Copyright Mia srl
// SPDX-License-Identifier: Apache-2.0
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { UndiciHeaders } from 'undici/types/dispatcher'
import {
  IProject,
  ITenant,
} from '@mia-platform/console-types'

import { HTTPClient } from './http-client'
import {
  ConfigToSave,
  ConfigurationRefType,
  CreatedRevision,
  CreatedVersion,
  CreateRevisionBody,
  CreateVersionBody,
  ProjectVersion,
  RetrievedConfiguration,
  SaveResponse,
} from './types/configuration'
import { PostProject, ProjectDraft, Template } from './types/governance'

export const internalEndpoint = process.env.BACKEND_INTERNAL_ENDPOINT || 'http://internal.local:3000'

export function BackendClientInternal (
  clientID?: string,
  clientSecret?: string,
  additionalHeaders: UndiciHeaders = {},
): BackendClient {
  const client = new HTTPClient(internalEndpoint, clientID, clientSecret, additionalHeaders)
  return new BackendClient(client)
}

export class BackendClient {
  #client: HTTPClient

  constructor (client: HTTPClient) {
    this.#client = client
  }

  listCompanies (): Promise<ITenant[]> {
    return this.#client.getPaginated<ITenant>(this.#companiesPath())
  }

  companyTemplates (tenantId: string): Promise<Template[]> {
    const params = new URLSearchParams({ tenantId: tenantId })
    return this.#client.getPaginated<Template>(this.#companyTemplatesPath(), params)
  }

  listProjects (tenantIds: string[], search?: string): Promise<Record<string, unknown>[]> {
    const params = new URLSearchParams({
      ...tenantIds.length > 0 && { tenantIds: tenantIds.join(',') },
      ...search && { search },
    })
    return this.#client.getPaginated<Record<string, unknown>>(this.#projectsPath(), params)
  }

  projectInfo (projectID: string): Promise<IProject> {
    return this.#client.get<IProject>(this.#projectInfoPath(projectID))
  }

  projectDraft (tenantId: string, projectID: string, templateID: string, projectName: string, description?: string): Promise<ProjectDraft> {
    const params = new URLSearchParams({
      tenantId: tenantId,
      projectId: projectID,
      templateId: templateID,
      projectName,
      ...description && { description },
    })

    return this.#client.get<ProjectDraft>(this.#projectsDraftPath(), params)
  }

  createProject (body: PostProject): Promise<Record<string, unknown>> {
    return this.#client.post<Record<string, unknown>>(this.#projectsPath(), body)
  }

  projectGitProviderGroups (projectId: string, gitConfigPath: string) {
    const params = new URLSearchParams({
      includeSelf: 'true',
    })

    const escapedPath = encodeURIComponent(gitConfigPath)
    return this.#client.getPaginated<Record<string, unknown>>(
      this.#projectGitProviderSubgroupsPath(projectId, escapedPath),
      params,
    )
  }

  getRevisionBasedConfiguration (
    prjID: string,
    refID: string,
    refType: ConfigurationRefType = 'revisions',
  ): Promise<RetrievedConfiguration> {
    return this.#client.get<RetrievedConfiguration>(this.#revisionConfigurationPath(prjID, refID, refType))
  }

  getEnvironmentBasedConfiguration (prjID: string, refID: string): Promise<RetrievedConfiguration> {
    return this.#client.get<RetrievedConfiguration>(this.#environmentConfigurationPath(prjID, refID))
  }

  getProjectRevisions (projectID: string): Promise<Record<string, unknown>> {
    return this.#client.get<Record<string, unknown>>(this.#projectRevisionsPath(projectID))
  }

  // Same endpoint and body used by the Console frontend to create a revision
  // in projects with the legacy workflow, where revisions are branches
  createProjectBranch (projectId: string, body: CreateRevisionBody): Promise<CreatedRevision> {
    return this.#client.post<CreatedRevision>(this.#projectBranchesPath(projectId), body)
  }

  // Same endpoint and body used by the Console frontend to create a revision
  // in projects with the enhanced workflow
  createProjectRevision (projectId: string, body: CreateRevisionBody): Promise<CreatedRevision> {
    return this.#client.post<CreatedRevision>(this.#projectRevisionsPath(projectId), body)
  }

  getProjectVersions (projectID: string): Promise<Record<string, unknown>> {
    return this.#client.get<Record<string, unknown>>(this.#projectVersionsPath(projectID))
  }

  createProjectVersion (projectID: string, body: CreateVersionBody): Promise<CreatedVersion> {
    return this.#client.post<CreatedVersion>(this.#projectVersionsPath(projectID), body)
  }

  getProjectVersion (projectID: string, versionName: string): Promise<ProjectVersion> {
    return this.#client.get<ProjectVersion>(this.#projectVersionPath(projectID, versionName))
  }

  async deleteProjectVersion (projectID: string, versionName: string): Promise<void> {
    await this.#client.delete(this.#projectVersionPath(projectID, versionName))
  }

  saveRevisionBasedConfiguration (prjID: string, refID: string, configuration: ConfigToSave): Promise<SaveResponse> {
    return this.#client.post<SaveResponse>(this.#revisionConfigurationPath(prjID, refID), configuration)
  }

  saveEnvironmentBasedConfiguration (prjID: string, refID: string, configuration: ConfigToSave): Promise<SaveResponse> {
    return this.#client.post<SaveResponse>(this.#environmentConfigurationPath(prjID, refID), configuration)
  }

  createRepository (
    projectID: string,
    templateID: string,
    name: string,
    resourceName: string,
    projectGroupPath: string,
    imageName: string,
    containerRegistryID?: string,
    pipeline?: string,
    defaultConfigMaps?: Record<string, unknown>[],
    defaultSecrets?: Record<string, unknown>[],
    description?: string,
  ): Promise<Record<string, unknown>> {
    const createServiceRepositoryBody = {
      serviceName: name,
      resourceName: resourceName,
      groupName: projectGroupPath,
      ...description && { serviceDescription: description },
      templateId: templateID,
      ...defaultConfigMaps && { defaultConfigMaps },
      ...defaultSecrets && { defaultSecrets },
      repoName: name,
      ...pipeline && { pipeline },
      imageName,
      containerRegistryId: containerRegistryID,
    }

    return this.#client.post<Record<string, unknown>>(this.#createRepositoryPath(projectID), createServiceRepositoryBody)
  }

  getCompanyRules (tenantId: string): Promise<Record<string, unknown>> {
    return this.#client.get<Record<string, unknown>>(this.#companyRulesPath(tenantId), new URLSearchParams({}))
  }

  #revisionConfigurationPath (prjID: string, refID: string, refType: ConfigurationRefType = 'revisions'): string {
    return `/api/backend/projects/${prjID}/${refType}/${encodeURIComponent(refID)}/configuration`
  }

  #environmentConfigurationPath (prjID: string, refID: string): string {
    return `/api/projects/${prjID}/environments/${encodeURIComponent(refID)}/configuration`
  }

  #companiesPath (): string {
    return '/api/backend/tenants/'
  }

  #companyTemplatesPath (): string {
    return `/api/backend/templates/`
  }

  #projectsPath (): string {
    return '/api/backend/projects/'
  }

  #projectsDraftPath (): string {
    return '/api/backend/projects/draft'
  }

  #projectInfoPath (projectID: string): string {
    return `/api/backend/projects/${projectID}/`
  }

  #projectRevisionsPath (projectID: string): string {
    return `/api/backend/projects/${projectID}/revisions`
  }

  #projectBranchesPath (projectId: string): string {
    return `/api/backend/projects/${projectId}/branches/`
  }

  #projectVersionsPath (projectID: string): string {
    return `/api/backend/projects/${projectID}/versions`
  }

  #projectVersionPath (projectID: string, versionName: string): string {
    return `/api/backend/projects/${projectID}/versions/${encodeURIComponent(versionName)}`
  }

  #projectGitProviderSubgroupsPath (projectID: string, group: string): string {
    return `/api/backend/projects/${projectID}/groups/${group}/subgroups`
  }

  #createRepositoryPath (projectID: string): string {
    return `/api/backend/projects/${projectID}/service`
  }

  #companyRulesPath (tenantId: string): string {
    return `api/backend/tenants/${encodeURIComponent(tenantId)}/rules`
  }
}
