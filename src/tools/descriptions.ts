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

export const toolNames = {
  // tenants tools
  LIST_TENANTS: 'list_tenants',
  LIST_TENANT_TEMPLATES: 'list_tenant_templates',
  LIST_TENANT_IAM: 'list_tenant_iam',
  VIEW_TENANT_AUDIT_LOGS: 'view_audit_logs',

  // marketplace tools
  LIST_MARKETPLACE: 'list_marketplace',
  LIST_MARKETPLACE_ITEM_VERSIONS: 'list_marketplace_item_versions',
  MARKETPLACE_ITEM_VERSION_INFO: 'marketplace_item_version_info',
  LIST_MARKETPLACE_ITEM_TYPE_DEFINITIONS: 'list_marketplace_item_type_definitions',
  MARKETPLACE_ITEM_TYPE_DEFINITION_INFO: 'marketplace_item_type_definition_info',

  // project tools
  LIST_PROJECTS: 'list_projects',
  LIST_PROJECTS_DESCRIPTION: 'List all projects in the company or tenant identified by the tenantId. If no tenantId is specified, it will list all projects in the current company or tenant. Try to use always search paramenter passing the project name if it is specified',
  GET_PROJECT_INFO: 'get_project_info',
  CREATE_PROJECT_FROM_TEMPLATE: 'create_project_from_template',

  // services tools
  CREATE_SERVICE_FROM_MARKETPLACE: 'create_service_from_marketplace',

  // deploy tools
  DEPLOY_PROJECT: 'deploy_project',
  COMPARE_UPDATE_FOR_DEPLOY: 'compare_update_for_deploy',
  PIPELINE_STATUS: 'deploy_pipeline_status',

  // configuration management tools
  LIST_CONFIGURATION_REVISIONS: 'list_configuration_revisions',
  CONFIGURATION_TO_SAVE: 'configuration_save',
  GET_CONFIGURATION: 'configuration_get',
  CREATE_COLLECTION: 'create_collection',
  CREATE_ENDPOINTS: 'create_endpoints',
  CREATE_VERSION: 'create_version',
  GET_VERSION: 'get_version',
  DELETE_VERSION: 'delete_version',
  LIST_PUBLIC_VARIABLES: 'list_public_variables',
  SET_PUBLIC_VARIABLES: 'set_public_variables',
  CREATE_BRANCH: 'create_branch',

  // runtime tools
  LIST_PODS: 'list_pods',
  GET_POD_LOGS: 'get_pod_logs',
  RESTART_PODS: 'restart_pods',
}

export const toolsDescriptions = {
  // tenants tools
  LIST_TENANTS: 'List Mia-Platform Console companies or tenants that the user can access. Only companies or tenants with AI features enabled will be returned.',
  LIST_TENANTS_TEMPLATES: 'List Mia-Platform project templates for a given company or tenant',
  LIST_TENANTS_IAM: 'List IAM user, groups and or service account for a company or tenant',
  VIEW_TENANTS_AUDIT_LOGS: `View audit logs for a company or tenant, to receive a detailed list of operations performed in the tenant by every user. \
You can filter the logs by date range. If no date range is specified by the user, please add a timestamp of the last 7 days. \
Do never attemp to fetch all the logs without a date range filter, as it could lead to performance issues.`,

  // marketplace tools
  LIST_MARKETPLACE: `List Mia-Platform Console marketplace items for a given company or tenant or the public ones if no company or tenant is specified. \
If the api-gateway is required, and not differently specified, create the envoy based api-gateway.
`,
  LIST_MARKETPLACE_ITEMS_VERSIONS: 'List all the available versions of a marketplace item',
  MARKETPLACE_ITEM_VERSION_INFO: 'Get information about a specific version of a marketplace item',
  LIST_MARKETPLACE_ITEM_TYPE_DEFINITIONS: 'List the metadata of all the marketplace Item Type Definitions the caller has permission to see (i.e., the ones available to all tenants and the private ones of tenants the user has permission to see)',
  MARKETPLACE_ITEM_TYPE_DEFINITION_INFO: 'Get information about a specific Item Type Definition identified by its compound primary key as path parameters (i.e., id of the tenant namespace, and name of the definition)',

  // project tools
  LIST_PROJECTS: `List Mia-Platform Projects that the user can access in the given companies or tenants. \
To do that before you need to know the tenantId with the tool ${toolNames.LIST_TENANTS}. \
Only Projects for companies or tenants that enabled AI features will be returned.`,
  GET_PROJECT_INFO: 'Get information about a Mia-Platform Console project',
  CREATE_PROJECT_FROM_TEMPLATE: `Create a new Mia-Platform Console project from a template in the given company or tenant. \
A template is required: retrieve the available ones with the tool ${toolNames.LIST_TENANT_TEMPLATES}. \
If the user did not specify a template, list the available ones and ask the user which one to use; do not pick one on their behalf. \
The template can be a public one or a private one, in this case you need to specify the tenantId of the template. \
The project name must be unique in the company or tenant. \
If no further action are required, return the _id and the link to the Console project at the user.`,

  // services tools
  CREATE_SERVICE_FROM_MARKETPLACE: `Create a new service in a Mia-Platform Console project starting from an element of the marketplace. If the service is already in the project, ask confirmation to the user if he wants to create another one or use the existing one.`,

  // deploy tools
  DEPLOY_PROJECT: `Deploy a project in a specific environment for the given company or tenant. Before running deploy, check differences using the tool ${toolNames.COMPARE_UPDATE_FOR_DEPLOY}. After running deploy, check the status of the pipeline using the tool ${toolNames.PIPELINE_STATUS}. \
The deploy type defaults to deploy_all, which deploys all services but restarts services whose image tag is not a semantic version (e.g. latest) only when forceDeployWhenNoSemver is true; smart_deploy deploys only the services whose configuration changed since the last deploy. \
For a full deploy that redeploys every service, including those with non-semver image tags, use deployType deploy_all with forceDeployWhenNoSemver true.`,
  COMPARE_UPDATE_FOR_DEPLOY: 'Compare the current deployed configuration with the new configuration to be deployed. This is useful to see what will change in the project after the deployment',
  PIPELINE_STATUS: `Get the status of a pipeline given a pipeline id. This is useful to check if the deployment is finished or if it failed. After running ${toolNames.DEPLOY_PROJECT} tool, check the status of the pipeline using the tool ${toolNames.PIPELINE_STATUS}`,

  // runtime tools
  LIST_PODS: `List all the pods in a project environment to know the information about the running services and their status.`,
  GET_POD_LOGS: `Get the logs of a specific pod in a project environment. It can be useful to debug issues with the running services.`,
  RESTART_PODS: `Restart one or more pods in a project environment by deleting them, so that their controller (Deployment, StatefulSet, etc.) recreates them. \
The pod names must come from the response of the ${toolNames.LIST_PODS} tool. \
This is a disruptive operation: ALWAYS ask the user for explicit confirmation before calling this tool, listing the pods that will be restarted.`,

  // configuration management tools
  LIST_CONFIGURATION_REVISIONS: 'List all the available revisions and tags for a project configuration',
  CONFIGURATION_TO_SAVE: 'Save the configuration for a project.',
  GET_CONFIGURATION: 'Get the actual configuration for a project for a specific revision or tag',
  CREATE_COLLECTION: `Create a new CRUD collection in a project. This tool accepts the collection name and user-defined fields, then automatically generates the complete collection structure including all mandatory fields (_id, creatorId, createdAt, updaterId, updatedAt, __STATE__), indexes, internal endpoints, and tags. If the crud-service does not exist in the project, it should be created first using the ${toolNames.CREATE_SERVICE_FROM_MARKETPLACE} tool.`,
  CREATE_ENDPOINTS: 'Create endpoints in a Mia-Platform Console project. This tool accepts endpoint type (custom or crud), name, and target (service name for custom endpoints or collection name for crud endpoints), then automatically generates the complete endpoint structure with all required fields, routes, and configurations.',
  CREATE_VERSION: `Create a new version of a project configuration starting from a revision. \
A version is an immutable snapshot (a tag) of the configuration of a revision at the moment of its creation, and it can be deployed with the ${toolNames.DEPLOY_PROJECT} tool using refType "version". \
The source revision must exist and the version name must not be already used: both can be checked with the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool. \
Before calling this tool, ask the user to confirm the version name and the source revision. `,
  GET_VERSION: `Get the details of a version of a project configuration: the commit it points to, its description and release note, and the revision it was created from. Version names can be found with the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool.`,
  DELETE_VERSION: `Delete a version of a project configuration. The revision the version was created from is not affected. \
This is a destructive and irreversible operation: ALWAYS ask the user for explicit confirmation before calling this tool, stating the name of the version that will be deleted.`,
  LIST_PUBLIC_VARIABLES: `List the public variables of a project for a specific revision or tag. \
Public variables are non-secret key/value pairs with a value for each environment, which can be interpolated in the project configuration. \
Each variable has a name and an environments object keyed by environment id, holding the value for that environment; variables flagged readOnly cannot be changed. \
The response also contains the environments defined by the project (every project has its own, with free ids) and the commitId the variables were read on: pass it as expectedCommitId to the ${toolNames.SET_PUBLIC_VARIABLES} tool. \
Secret variables are not returned by this tool.`,
  SET_PUBLIC_VARIABLES: `Create, update or delete public variables of a project in a revision, saving a new version of the project configuration. \
The tool takes only the changes to apply: the latest configuration is read and saved within the same call, and variables not listed are left untouched. \
- upsert: for each variable, the value to set for each listed environment. If the variable exists, only the listed environments are changed and the values of other environments are kept; otherwise it is created. Every created or updated variable is saved with an entry for each project environment: environments without a value get an empty value. \
- delete: names of the variables to remove. \
All changes are validated before saving and the call fails without saving anything if: no change is requested, a name is invalid or repeated, a variable is both upserted and deleted, a variable to delete does not exist, a read-only variable would be modified or deleted, an environment id does not belong to the project, or the revision moved on after ${toolNames.LIST_PUBLIC_VARIABLES} read it (expectedCommitId does not match the current commit). \
ALWAYS call it first with dryRun true and show the user the comparison (created, updated and deleted variables, and each value before and after); only after the user confirms call it again with dryRun false. \
Saving does not deploy: the changes take effect on the environments only after the next deploy, which can be done with the ${toolNames.DEPLOY_PROJECT} tool. \
Prefer a dedicated revision created with ${toolNames.CREATE_BRANCH} to changing the main one directly.`,
  CREATE_BRANCH: `Create a new branch (revision) of a project configuration starting from an existing revision, like the "Save on new branch" action of the Console. \
The source revision must exist: revisions can be found with the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool. Before calling this tool, ask the user to confirm the branch name and the source revision.`,
}

export const paramsDescriptions = {
  // Misc
  LIMIT: 'The number of documents to be fetched when requesting the list.',
  CONTINUE_TOKEN: 'If the previous paginated list request has not finished, you\'ll have received a "continue" token. Use it in this request to continue to get users.',

  // Tenant
  TENANT_ID: `The Mia-Platform Console company or tenant to use. Can be found in the tenantId field of the ${toolNames.LIST_TENANTS} tool`,
  SEARCH_STRING_PROJECT: `The search string to use to filter the projects. Try always to use this parameter to filter the projects. Only if you are not able to find the project you are looking for, use only the tenantId parameter. But before doing that try with different combinations of the search string. If you are not able to find the search string use ""`,

  MULTIPLE_TENANT_IDS: `One or more Mia-Platform Console companies or tenants to filter. Can be found in the tenantId field of the ${toolNames.LIST_TENANTS} tool`,

  // IAM
  IAM_IDENTITY_TYPE: 'Filter the IAM entities by type',

  // Audit Logs
  AUDIT_LOG_FROM: 'The start date of the audit logs to fetch, in ISO 8601 format (YYYY-MM-DDTHH:mm:ss, e.g., "2024-01-15T10:30:00"). Include this parameter to limit the logs if the parameter "to" is included as well.',
  AUDIT_LOG_TO: 'The end date of the audit logs to fetch, in ISO 8601 format (YYYY-MM-DDTHH:mm:ss, e.g., "2024-01-15T23:59:59"). Include this parameter to limit the logs if the parameter "from" is included as well.',

  // Marketplace
  MARKETPLACE_ITEM_ID: `The marketplace item to use to create the service. Can be found in the itemId field of the ${toolNames.LIST_MARKETPLACE} tool`,
  MARKETPLACE_ITEM_TYPE: `Type of marketplace item to filter, omit this parameter to not filter by type. \
It can be a full Item Type Definition URN (following the pattern \`urn:<itd.metadata.namespace.id>:mktp:itd:<itd.metadata.name>\`), or a just an Item Type Definition name (i.e., \`itd.metadata.name\`) which will be considered belonging to the Mia-Platform default namespace. The relevant Item Type Definition fields can be found in the metadata.namespace.id and metadata.name fields of the ${toolNames.LIST_MARKETPLACE_ITEM_TYPE_DEFINITIONS} tool. \
The following values are built-in types belonging to the default Mia-Platform namespace: \
- application: Applications are bundles of resources that brings together services (i.e., plugins, templates, and examples), endpoints, CRUD collections, and public variables to ease the setup of large-scale artifacts. \
- example: Examples works no differently than templates, in the sense that they too provide an archive with base configurations. Unlike templates, examples should come with some features already implemented and tailored to help the user better familiarize with the development environment. \
- extension: Extensions are custom pages that enhances Console capabilities by integrating it into the sidebar navigation. Since extensions have their own dedicated section, they are left out by the Software Catalog UI. Extensions can still be managed with miactl, and API calls. \
- custom-resource: Infrastructure resources are custom objects that are not part of the standard Console supported resources. They can be managed from the dedicated section of the Console Design area. \
- plugin: Plugins are services that can be instantiated from the microservices section of the Console Design area. Practically speaking, plugins are Docker images that comes with some predefined configurations to make them work in Console projects (e.g., environment variables, config maps, probes...). \
- proxy: Proxies are specific configurations used to invoke APIs that are not part of the current project but may be exposed by an external provider or another project. Proxies can be instantiated from the dedicated section of the Console Design area. \
- sidecar: Sidecars are secondary utility containers running side by side with the main container in the same host. They are Docker images that can be instantiated from the dedicated section of the Console Design area. \
- template: Templates can be instantiated in Console the same as plugins. The difference is that they provide an archive that is cloned in the Project scope, instead of a Docker image, giving developers direct access to the codebase to evolve it at will. Templates are meant to be starting points with the bear minimum needed to start a service. Just like plugins, templates may also come with some predefined configurations. \
- infrastructure-component-runtime: Infrastructure Component runtime items are custom objects that are not part of the standard Console supported resources. They can be managed in the context of Infrastructure Project to be able to collect runtime data for visualization within Console.`,
  MARKETPLACE_ITEM_TENANT_ID: `The tenant of the marketplace item. Can be found in the tenantId field of the ${toolNames.LIST_MARKETPLACE} tool`,
  MARKETPLACE_ITEM_VERSION: `The version of the marketplace item to use. Can be found in the version field of the ${toolNames.LIST_MARKETPLACE} tool. This is optional, if not specified the latest version will be used`,
  MARKETPLACE_ITEM_SEARCH: `The search string to use to filter the marketplace items. This is optional, if not specified all the marketplace items will be returned`,
  MARKETPLACE_TENANT_ID_FILTER: `The Mia-Platform Console company or tenant for which to return both the public and private marketplace resources. \
Can be found in the tenantId field of the ${toolNames.LIST_TENANTS} tool.`,
  MARKETPLACE_ITD_LIST_NAMESPACE: `A comma-separated list of tenant ids to filter Item Type Definitions by (it will be matched against metadata.namespace.id). Can be found in the tenantId field of the ${toolNames.LIST_MARKETPLACE} tool`,
  MARKETPLACE_ITD_LIST_NAME: `A comma-separated list of names to filter Item Type Definitions by (it will be matched against metadata.name)`,
  MARKETPLACE_ITD_LIST_DISPLAY_NAME: `A comma-separated list of display names to filter Item Type Definitions by (it will be matched against metadata.displayName)`,
  MARKETPLACE_ITD_TENANT_ID: `The tenant id of the marketplace Item Type Definition (it will be matched against metadata.namespace.id). Can be found in the tenantId field of the ${toolNames.LIST_MARKETPLACE} tool`,
  MARKETPLACE_ITD_NAME: `The name of the marketplace Item Type Definition (it will be matched against metadata.name). Can be found in the metadata.name field of the ${toolNames.LIST_MARKETPLACE_ITEM_TYPE_DEFINITIONS} tool`,

  // Project
  PROJECT_ID: `The project to use. Can be found in the _id field of the ${toolNames.LIST_PROJECTS} tool`,
  PROJECT_NAME: 'The name of the project. It must be unique in the company or tenant',
  PROJECT_DESCRIPTION: 'The description of the project',
  TEMPLATE_ID: `The template to use to create the project. Can be found in the templateId field of the ${toolNames.LIST_TENANT_TEMPLATES} tool`,
  PROJECT_ENVIRONMENT_ID: `The environment of the project to use. Can be found in the environments filed of the ${toolNames.GET_PROJECT_INFO} or ${toolNames.LIST_PROJECTS} tools`,

  // Service
  SERVICE_NAME: 'The name of the service. It must be unique in the project',
  SERVICE_DESCRIPTION: 'The description of the service',

  // Configuration
  REF_TYPE: `The type of the reference to use, can be revision or version. Can be found in the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool`,
  REF_ID: `The id of the reference to use, can be the revision or version. Can be found in the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool`,
  COLLECTION_NAME: `The name of the collection to create. Must be a valid identifier (letters, numbers, underscores).`,
  COLLECTION_FIELDS: `The user-defined fields for the collection. Each field should be an object with: name (string), type (string), description (string). Supported types: "string", "number", "boolean", "Date", "ObjectId", "Array_string", "Array_number", "Array_RawObject", "RawObject". Example: [{"name": "firstName", "type": "string", "description": "User first name"}, {"name": "age", "type": "number", "description": "User age"}]`,
  ENDPOINT_TYPE: `The type of endpoint to create. Can be "custom" for service endpoints or "crud" for collection endpoints.`,
  ENDPOINT_NAME: `The name of the endpoint to create. This will be used as the basePath (e.g., "/customer" for name "customer").`,
  ENDPOINT_TARGET: `The target for the endpoint. For custom endpoints, this is the service name. For crud endpoints, this is the collection name.`,
  REVISION_NAME: `The name of the revision to create the version from. Can be found in the revisions field of the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool`,
  NEW_VERSION_NAME: 'The name of the version to create. It must be unique in the project and can contain only letters, numbers, underscores, dots, dashes and curly braces',
  REVISION_ID: `The revision to save the changes to. Can be found in the revisions field of the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool`,
  PUBLIC_VARIABLES_UPSERT: `The public variables to create or update. Each item has a name (uppercase letters, digits and underscores, starting with a letter, e.g. "API_BASE_URL") and an environments object mapping each environment id to the value to set, e.g. {"name": "API_BASE_URL", "environments": {"DEV": "https://dev.example.com", "PROD": "https://example.com"}}. Use only the environment ids returned in the environments field of the ${toolNames.LIST_PUBLIC_VARIABLES} tool. Environments not listed keep their current value, or get an empty value if they have none.`,
  PUBLIC_VARIABLES_DELETE: 'The names of the public variables to delete. Each variable must exist and must not be read-only.',
  EXPECTED_COMMIT_ID: 'The commitId returned by the list_public_variables tool. The call fails if the branch has a different commit, to avoid overwriting newer changes.',
  DRY_RUN: 'When true nothing is saved and only the before/after comparison is returned. Defaults to true.',
  FROM_REF: 'The name of the revision to create the branch from',
  NEW_BRANCH_NAME: 'The name of the branch to create. It must not exist yet in the project',
  VERSION_NAME: `The name of the version. Can be found in the versions field of the ${toolNames.LIST_CONFIGURATION_REVISIONS} tool`,
  VERSION_MESSAGE: 'Optional message describing the version',
  VERSION_RELEASE_DESCRIPTION: 'Optional release note of the version',
  SERVICES: `The services to create or update. The key is the name of the service, the value is the service object. If the service not exists in the project, create it with ${toolNames.CREATE_SERVICE_FROM_MARKETPLACE} tool.
  An example of a service is:
  {
    "type": "custom",
    "advanced": false,
    "name": "echo-service",
    "dockerImage": "davidebianchi/echo-service",
    "replicas": 1,
    "serviceAccountName": "echo-service",
    "logParser": "mia-json",
    "environment": [
      {
        "name": "HTTP_PORT",
        "valueType": "plain",
        "value": "3000"
      }
    ],
    "annotations": [
      {
        "name": "fluentbit.io/parser",
        "value": "pino",
        "description": "Pino parser annotation for Fluent Bit",
        "readOnly": true
      }
    ],
    "labels": [
      {
        "name": "app",
        "value": "echo-service",
        "description": "Name of the microservice, in the service selector",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "app.kubernetes.io/name",
        "value": "echo-service",
        "description": "Name of the microservice",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "app.kubernetes.io/version",
        "value": "latest",
        "description": "Tag of the Docker image",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "app.kubernetes.io/component",
        "value": "custom",
        "description": "Microservice kind, for the Console",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "app.kubernetes.io/part-of",
        "value": "test-mcp-creation",
        "description": "Project that own the microservice",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "app.kubernetes.io/managed-by",
        "value": "mia-platform",
        "description": "Identify who manage the service",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "mia-platform.eu/stage",
        "value": "{{STAGE_TO_DEPLOY}}",
        "description": "Environment used for the deploy",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "mia-platform.eu/tenant",
        "value": "390f60bf-7d4f-45f3-86eb-9d8a20957819",
        "description": "Tenant owner of the project",
        "readOnly": true,
        "isSelector": false
      },
      {
        "name": "mia-platform.eu/log-type",
        "value": "mia-json",
        "description": "Format of logs for the microservice",
        "readOnly": true,
        "isSelector": false
      }
    ],
    "resources": {
      "cpuLimits": {
        "max": "100m",
        "min": "100m"
      },
      "memoryLimits": {
        "max": "150Mi",
        "min": "150Mi"
      }
    },
    "tags": [
      "custom"
    ],
    "createdAt": "2025-05-08T17:26:48.798Z",
    "containerPorts": [
      {
        "name": "http",
        "from": 80,
        "to": 3000
      }
    ],
    "terminationGracePeriodSeconds": 30,
    "configMaps": [
      {
        "name": "config",
        "mountPath": "/foo"
      }
    ]
  }
`,
  CONFIG_MAPS: `The config maps to create or update. The key is the name of the config map, the value is the config map object.
  An example of a config map is:
  {
    name: 'config',
    files: [
      {
        name: 'config.json',
        content: '{}'
      }
    ]
  }
`,
  SERVICE_ACCOUNTS: `The service accounts to create or update. The key is the name of the service account, the value is the service account name. \
An example of a service account is: \
  \`\`\`json
  {
    name: 'echo-service',
  }
  \`\`\``,

  // Deploy
  DEPLOY_TYPE: 'The deploy strategy: deploy_all (default) deploys all services, smart_deploy deploys only the services whose configuration changed since the last deploy',
  FORCE_DEPLOY_WHEN_NO_SEMVER: 'Only with deploy_all: when true, also redeploys services whose image tag is not a semantic version (e.g. latest). Defaults to false',
  PIPELINE_ID: `The id of the pipeline to check the status of. Can be found in the response of the ${toolNames.DEPLOY_PROJECT} tool`,

  // Runtime
  POD_NAME: `The name of the pod to get the logs from. Can be found in the response of the ${toolNames.LIST_PODS} tool`,
  CONTAINER_NAME: `The name of the container pod to get the logs from. Can be found in the response of the ${toolNames.LIST_PODS} tool`,
  POD_NAMES: `The names of the pods to restart. Can be found in the response of the ${toolNames.LIST_PODS} tool`,
}
