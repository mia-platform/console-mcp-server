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

import {
  Collections,
  ConfigMaps,
  ConfigServiceSecrets,
  Config as ConfigType,
  Endpoints,
  Listeners,
  PublicVariable,
  ServiceAccounts,
  Services,
} from '@mia-platform/console-types'

export type Config = ConfigType

export type ConfigurationRefType = 'revisions' | 'versions'

export type RetrievedConfiguration = ConfigType & {
  fastDataConfig: unknown
  microfrontendPluginsConfig: unknown
  extensionsConfig: unknown
  enabledFeatures: unknown
}

export interface ResourcesToCreate {
  services?: Services
  serviceAccounts?: ServiceAccounts
  configMaps?: ConfigMaps
  serviceSecrets?: ConfigServiceSecrets
  listeners?: Listeners
  endpoints?: Endpoints
  collections?: Collections
}

export interface ConfigToSave {
  title: string
  previousSave?: string
  config: Config
  fastDataConfig: unknown
  microfrontendPluginsConfig: unknown
  extensionsConfig: unknown
  deletedElements: Record<string, unknown>
}

export interface SaveResponse {
  id: string
  upgraded?: boolean
}

export interface SaveConfigurationOptions {
  throwIfServiceAlreadyExists?: boolean
}

export interface DockerSuggestionPrefix {
  prefix: string
}

export interface CreateVersionBody {
  tagName: string
  ref: string
  message?: string
  releaseDescription?: string
}

export interface CreatedVersion {
  name: string
}

export interface VersionCommitInfo {
  date: string
  changesId: string
  author: string
  authorEmail: string
}

export interface ProjectVersion {
  name: string
  commit: VersionCommitInfo
  versionInfo: {
    description?: string
    releaseNote?: string
  }
  origin: VersionCommitInfo & {
    name: string
    type: string
  }
  metadata?: Record<string, unknown>
}

export interface PublicVariablesListing {
  commitId: string

  /** Environments of the project: a value can be set for each of these ids. */
  environments: ProjectEnvironment[]
  publicVariables: PublicVariable[]
}

export interface PublicVariableToUpsert {
  name: string

  /** Value of the variable keyed by environment id. */
  environments: Record<string, string>
}

export interface PublicVariablesChanges {
  upsert?: PublicVariableToUpsert[]
  delete?: string[]
}

export interface PublicVariablesChangesSummary {
  created: string[]
  updated: string[]
  deleted: string[]
}

export interface AppliedPublicVariablesChanges extends PublicVariablesChangesSummary {
  publicVariables: PublicVariable[]
}

/** A single value that changes: `before` is missing when the variable has no value for the environment yet. */
export interface PublicVariableChange {
  name: string
  environment: string
  before?: string
  after: string
}

export interface SetPublicVariablesOptions {

  /** Commit the caller read the variables on: the save is refused if the branch moved on. */
  expectedCommitId: string

  /** When true nothing is saved, only the comparison is returned. */
  dryRun?: boolean
}

export interface SetPublicVariablesResult extends PublicVariablesChangesSummary {
  dryRun: boolean
  saved: boolean
  previousCommitId: string
  commitId?: string
  changes: PublicVariableChange[]
}

export interface CreateBranchBody {
  branchName: string
  fromRef: string
}

export interface CreatedBranch {
  name: string
}

export interface ProjectEnvironment {
  envId: string
  label?: string
}
