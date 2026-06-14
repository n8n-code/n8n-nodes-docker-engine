import type { INodeProperties } from 'n8n-workflow';

export const serviceDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					]
				}
			},
			"options": [
				{
					"name": "Service List",
					"value": "Service List",
					"action": "List services",
					"description": "List services",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/services"
						}
					}
				},
				{
					"name": "Service Create",
					"value": "Service Create",
					"action": "Create a service",
					"description": "Create a service",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/services/create"
						}
					}
				},
				{
					"name": "Service Delete",
					"value": "Service Delete",
					"action": "Delete a service",
					"description": "Delete a service",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/services/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Service Inspect",
					"value": "Service Inspect",
					"action": "Inspect a service",
					"description": "Inspect a service",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/services/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Service Logs",
					"value": "Service Logs",
					"action": "Get service logs",
					"description": "Get `stdout` and `stderr` logs from a service.\n\n**Note**: This endpoint works only for services with the `json-file` or `journald` logging drivers.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/services/{{$parameter[\"id\"]}}/logs"
						}
					}
				},
				{
					"name": "Service Update",
					"value": "Service Update",
					"action": "Update a service",
					"description": "Update a service",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/services/{{$parameter[\"id\"]}}/update"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of the filters (a `map[string][]string`) to process on the services list. Available filters:\n\n- `id=<service id>`\n- `label=<service label>`\n- `mode=[\"replicated\"|\"global\"]`\n- `name=<service name>`\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service List"
					]
				}
			}
		},
		{
			"displayName": "POST /services/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "X Registry Auth",
			"name": "X-Registry-Auth",
			"description": "A base64-encoded auth configuration for pulling from private registries. [See the authentication section for details.](#section/Authentication)",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Registry-Auth": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Spec",
			"name": "EndpointSpec",
			"type": "json",
			"default": "{\n  \"Mode\": \"vip\",\n  \"Ports\": [\n    {}\n  ]\n}",
			"description": "Properties that can be configured to access and load balance a service.",
			"routing": {
				"send": {
					"property": "EndpointSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "Labels",
			"type": "json",
			"default": "{}",
			"description": "User-defined key/value metadata.",
			"routing": {
				"send": {
					"property": "Labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "Mode",
			"type": "json",
			"default": "{\n  \"Replicated\": {}\n}",
			"description": "Scheduling mode for the service.",
			"routing": {
				"send": {
					"property": "Mode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the service.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Networks",
			"name": "Networks",
			"type": "json",
			"default": "[\n  {\n    \"Aliases\": [\n      null\n    ]\n  }\n]",
			"description": "Array of network names or IDs to attach the service to.",
			"routing": {
				"send": {
					"property": "Networks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Rollback Config",
			"name": "RollbackConfig",
			"type": "json",
			"default": "{\n  \"MaxFailureRatio\": 0\n}",
			"description": "Specification for the rollback strategy of the service.",
			"routing": {
				"send": {
					"property": "RollbackConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Task Template",
			"name": "TaskTemplate",
			"type": "json",
			"default": "{\n  \"ContainerSpec\": {\n    \"Args\": [\n      null\n    ],\n    \"Command\": [\n      null\n    ],\n    \"Configs\": [\n      {\n        \"File\": {}\n      }\n    ],\n    \"DNSConfig\": {\n      \"Nameservers\": [\n        null\n      ],\n      \"Options\": [\n        null\n      ],\n      \"Search\": [\n        null\n      ]\n    },\n    \"Env\": [\n      null\n    ],\n    \"Groups\": [\n      null\n    ],\n    \"HealthCheck\": {\n      \"Test\": [\n        null\n      ]\n    },\n    \"Hosts\": [\n      null\n    ],\n    \"Mounts\": [\n      {\n        \"BindOptions\": {},\n        \"TmpfsOptions\": {},\n        \"VolumeOptions\": {\n          \"DriverConfig\": {},\n          \"NoCopy\": false\n        }\n      }\n    ],\n    \"Privileges\": {\n      \"CredentialSpec\": {},\n      \"SELinuxContext\": {}\n    },\n    \"Secrets\": [\n      {\n        \"File\": {}\n      }\n    ]\n  },\n  \"LogDriver\": {},\n  \"Networks\": [\n    {\n      \"Aliases\": [\n        null\n      ]\n    }\n  ],\n  \"Placement\": {\n    \"Constraints\": [\n      \"node.hostname!=node3.corp.example.com\",\n      \"node.role!=manager\",\n      \"node.labels.type==production\"\n    ],\n    \"Platforms\": [\n      {\n        \"Architecture\": \"x86_64\",\n        \"OS\": \"linux\"\n      }\n    ],\n    \"Preferences\": [\n      {\n        \"Spread\": {\n          \"SpreadDescriptor\": \"node.labels.datacenter\"\n        }\n      },\n      {\n        \"Spread\": {\n          \"SpreadDescriptor\": \"node.labels.rack\"\n        }\n      }\n    ]\n  },\n  \"PluginSpec\": {\n    \"PluginPrivilege\": [\n      {\n        \"Value\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"Resources\": {\n    \"Limits\": {\n      \"GenericResources\": [\n        {\n          \"DiscreteResourceSpec\": {\n            \"Kind\": \"SSD\",\n            \"Value\": 3\n          }\n        },\n        {\n          \"NamedResourceSpec\": {\n            \"Kind\": \"GPU\",\n            \"Value\": \"UUID1\"\n          }\n        },\n        {\n          \"NamedResourceSpec\": {\n            \"Kind\": \"GPU\",\n            \"Value\": \"UUID2\"\n          }\n        }\n      ],\n      \"MemoryBytes\": 8272408576,\n      \"NanoCPUs\": 4000000000\n    },\n    \"Reservation\": {}\n  },\n  \"RestartPolicy\": {\n    \"MaxAttempts\": 0,\n    \"Window\": 0\n  }\n}",
			"description": "User modifiable task configuration.",
			"routing": {
				"send": {
					"property": "TaskTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "Update Config",
			"name": "UpdateConfig",
			"type": "json",
			"default": "{\n  \"MaxFailureRatio\": 0\n}",
			"description": "Specification for the update strategy of the service.",
			"routing": {
				"send": {
					"property": "UpdateConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /services/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of service.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /services/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of service.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Inspect"
					]
				}
			}
		},
		{
			"displayName": "Insert Defaults",
			"name": "insertDefaults",
			"description": "Fill empty fields with default values.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "insertDefaults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Inspect"
					]
				}
			}
		},
		{
			"displayName": "GET /services/{id}/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the service",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "Details",
			"name": "details",
			"description": "Show service context and extra details provided to logs.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "details",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "Follow",
			"name": "follow",
			"description": "Return the logs as a stream.\n\nThis will return a `101` HTTP response with a `Connection: upgrade` header, then hijack the HTTP connection to send raw output. For more information about hijacking and the stream format, [see the documentation for the attach endpoint](#operation/ContainerAttach).\n",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "follow",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "Stdout",
			"name": "stdout",
			"description": "Return logs from `stdout`",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stdout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "Stderr",
			"name": "stderr",
			"description": "Return logs from `stderr`",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stderr",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "Only return logs since this time, as a UNIX timestamp",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "Timestamps",
			"name": "timestamps",
			"description": "Add timestamps to every log line",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "timestamps",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "Tail",
			"name": "tail",
			"description": "Only return this number of log lines from the end of the logs. Specify as an integer or `all` to output all log lines.",
			"default": "all",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tail",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Logs"
					]
				}
			}
		},
		{
			"displayName": "POST /services/{id}/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of service.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The version number of the service object being updated. This is required to avoid conflicting writes.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Registry Auth From",
			"name": "registryAuthFrom",
			"description": "If the X-Registry-Auth header is not specified, this parameter indicates where to find registry authorization credentials. The valid values are `spec` and `previous-spec`.",
			"default": "spec",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "registryAuthFrom",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Rollback",
			"name": "rollback",
			"description": "Set to this parameter to `previous` to cause a server-side rollback to the previous service spec. The supplied spec will be ignored in this case.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rollback",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "X Registry Auth",
			"name": "X-Registry-Auth",
			"description": "A base64-encoded auth configuration for pulling from private registries. [See the authentication section for details.](#section/Authentication)",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Registry-Auth": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Spec",
			"name": "EndpointSpec",
			"type": "json",
			"default": "{\n  \"Mode\": \"vip\",\n  \"Ports\": [\n    {}\n  ]\n}",
			"description": "Properties that can be configured to access and load balance a service.",
			"routing": {
				"send": {
					"property": "EndpointSpec",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "Labels",
			"type": "json",
			"default": "{}",
			"description": "User-defined key/value metadata.",
			"routing": {
				"send": {
					"property": "Labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "Mode",
			"type": "json",
			"default": "{\n  \"Replicated\": {}\n}",
			"description": "Scheduling mode for the service.",
			"routing": {
				"send": {
					"property": "Mode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "Name of the service.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Networks",
			"name": "Networks",
			"type": "json",
			"default": "[\n  {\n    \"Aliases\": [\n      null\n    ]\n  }\n]",
			"description": "Array of network names or IDs to attach the service to.",
			"routing": {
				"send": {
					"property": "Networks",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Rollback Config",
			"name": "RollbackConfig",
			"type": "json",
			"default": "{\n  \"MaxFailureRatio\": 0\n}",
			"description": "Specification for the rollback strategy of the service.",
			"routing": {
				"send": {
					"property": "RollbackConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Task Template",
			"name": "TaskTemplate",
			"type": "json",
			"default": "{\n  \"ContainerSpec\": {\n    \"Args\": [\n      null\n    ],\n    \"Command\": [\n      null\n    ],\n    \"Configs\": [\n      {\n        \"File\": {}\n      }\n    ],\n    \"DNSConfig\": {\n      \"Nameservers\": [\n        null\n      ],\n      \"Options\": [\n        null\n      ],\n      \"Search\": [\n        null\n      ]\n    },\n    \"Env\": [\n      null\n    ],\n    \"Groups\": [\n      null\n    ],\n    \"HealthCheck\": {\n      \"Test\": [\n        null\n      ]\n    },\n    \"Hosts\": [\n      null\n    ],\n    \"Mounts\": [\n      {\n        \"BindOptions\": {},\n        \"TmpfsOptions\": {},\n        \"VolumeOptions\": {\n          \"DriverConfig\": {},\n          \"NoCopy\": false\n        }\n      }\n    ],\n    \"Privileges\": {\n      \"CredentialSpec\": {},\n      \"SELinuxContext\": {}\n    },\n    \"Secrets\": [\n      {\n        \"File\": {}\n      }\n    ]\n  },\n  \"LogDriver\": {},\n  \"Networks\": [\n    {\n      \"Aliases\": [\n        null\n      ]\n    }\n  ],\n  \"Placement\": {\n    \"Constraints\": [\n      \"node.hostname!=node3.corp.example.com\",\n      \"node.role!=manager\",\n      \"node.labels.type==production\"\n    ],\n    \"Platforms\": [\n      {\n        \"Architecture\": \"x86_64\",\n        \"OS\": \"linux\"\n      }\n    ],\n    \"Preferences\": [\n      {\n        \"Spread\": {\n          \"SpreadDescriptor\": \"node.labels.datacenter\"\n        }\n      },\n      {\n        \"Spread\": {\n          \"SpreadDescriptor\": \"node.labels.rack\"\n        }\n      }\n    ]\n  },\n  \"PluginSpec\": {\n    \"PluginPrivilege\": [\n      {\n        \"Value\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"Resources\": {\n    \"Limits\": {\n      \"GenericResources\": [\n        {\n          \"DiscreteResourceSpec\": {\n            \"Kind\": \"SSD\",\n            \"Value\": 3\n          }\n        },\n        {\n          \"NamedResourceSpec\": {\n            \"Kind\": \"GPU\",\n            \"Value\": \"UUID1\"\n          }\n        },\n        {\n          \"NamedResourceSpec\": {\n            \"Kind\": \"GPU\",\n            \"Value\": \"UUID2\"\n          }\n        }\n      ],\n      \"MemoryBytes\": 8272408576,\n      \"NanoCPUs\": 4000000000\n    },\n    \"Reservation\": {}\n  },\n  \"RestartPolicy\": {\n    \"MaxAttempts\": 0,\n    \"Window\": 0\n  }\n}",
			"description": "User modifiable task configuration.",
			"routing": {
				"send": {
					"property": "TaskTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
		{
			"displayName": "Update Config",
			"name": "UpdateConfig",
			"type": "json",
			"default": "{\n  \"MaxFailureRatio\": 0\n}",
			"description": "Specification for the update strategy of the service.",
			"routing": {
				"send": {
					"property": "UpdateConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service"
					],
					"operation": [
						"Service Update"
					]
				}
			}
		},
];
