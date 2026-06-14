import type { INodeProperties } from 'n8n-workflow';

export const pluginDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					]
				}
			},
			"options": [
				{
					"name": "Plugin List",
					"value": "Plugin List",
					"action": "List plugins",
					"description": "Returns information about installed plugins.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/plugins"
						}
					}
				},
				{
					"name": "Plugin Create",
					"value": "Plugin Create",
					"action": "Create a plugin",
					"description": "Create a plugin",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/plugins/create"
						}
					}
				},
				{
					"name": "Get Plugin Privileges",
					"value": "Get Plugin Privileges",
					"action": "Get plugin privileges",
					"description": "Get plugin privileges",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/plugins/privileges"
						}
					}
				},
				{
					"name": "Plugin Pull",
					"value": "Plugin Pull",
					"action": "Install a plugin",
					"description": "Pulls and installs a plugin. After the plugin is installed, it can be enabled using the [`POST /plugins/{name}/enable` endpoint](#operation/PostPluginsEnable).\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/plugins/pull"
						}
					}
				},
				{
					"name": "Plugin Delete",
					"value": "Plugin Delete",
					"action": "Remove a plugin",
					"description": "Remove a plugin",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/plugins/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Plugin Disable",
					"value": "Plugin Disable",
					"action": "Disable a plugin",
					"description": "Disable a plugin",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/plugins/{{$parameter[\"name\"]}}/disable"
						}
					}
				},
				{
					"name": "Plugin Enable",
					"value": "Plugin Enable",
					"action": "Enable a plugin",
					"description": "Enable a plugin",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/plugins/{{$parameter[\"name\"]}}/enable"
						}
					}
				},
				{
					"name": "Plugin Inspect",
					"value": "Plugin Inspect",
					"action": "Inspect a plugin",
					"description": "Inspect a plugin",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/plugins/{{$parameter[\"name\"]}}/json"
						}
					}
				},
				{
					"name": "Plugin Push",
					"value": "Plugin Push",
					"action": "Push a plugin",
					"description": "Push a plugin to the registry.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/plugins/{{$parameter[\"name\"]}}/push"
						}
					}
				},
				{
					"name": "Plugin Set",
					"value": "Plugin Set",
					"action": "Configure a plugin",
					"description": "Configure a plugin",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/plugins/{{$parameter[\"name\"]}}/set"
						}
					}
				},
				{
					"name": "Plugin Upgrade",
					"value": "Plugin Upgrade",
					"action": "Upgrade a plugin",
					"description": "Upgrade a plugin",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/plugins/{{$parameter[\"name\"]}}/upgrade"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /plugins",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of the filters (a `map[string][]string`) to process on the plugin list. Available filters:\n\n- `capability=<capability name>`\n- `enable=<true>|<false>`\n",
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
						"Plugin"
					],
					"operation": [
						"Plugin List"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Create"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/create<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Create"
					]
				}
			}
		},
		{
			"displayName": "GET /plugins/privileges",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Get Plugin Privileges"
					]
				}
			}
		},
		{
			"displayName": "Remote",
			"name": "remote",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "remote",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Get Plugin Privileges"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/pull",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Pull"
					]
				}
			}
		},
		{
			"displayName": "Remote",
			"name": "remote",
			"required": true,
			"description": "Remote reference for plugin to install.\n\nThe `:latest` tag is optional, and is used as the default if omitted.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "remote",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Pull"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Local name for the pulled plugin.\n\nThe `:latest` tag is optional, and is used as the default if omitted.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Pull"
					]
				}
			}
		},
		{
			"displayName": "X Registry Auth",
			"name": "X-Registry-Auth",
			"description": "A base64-encoded auth configuration to use when pulling a plugin from a registry. [See the authentication section for details.](#section/Authentication)",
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
						"Plugin"
					],
					"operation": [
						"Plugin Pull"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"Value\": [\n    null\n  ]\n}",
			"description": "Describes a permission accepted by the user upon installing the plugin.",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Pull"
					]
				}
			}
		},
		{
			"displayName": "DELETE /plugins/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Delete"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"description": "Disable the plugin before removing. This may result in issues if the plugin is in use by a container.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "force",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/{name}/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Disable"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Disable"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/{name}/enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Enable"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Enable"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "timeout",
			"description": "Set the HTTP client timeout (in seconds)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Enable"
					]
				}
			}
		},
		{
			"displayName": "GET /plugins/{name}/json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Inspect"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/{name}/push",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Push"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Push"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/{name}/set",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Set"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Set"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Set"
					]
				}
			}
		},
		{
			"displayName": "POST /plugins/{name}/upgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Upgrade"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the plugin. The `:latest` tag is optional, and is the default if omitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Upgrade"
					]
				}
			}
		},
		{
			"displayName": "Remote",
			"name": "remote",
			"required": true,
			"description": "Remote reference to upgrade to.\n\nThe `:latest` tag is optional, and is used as the default if omitted.\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "remote",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Upgrade"
					]
				}
			}
		},
		{
			"displayName": "X Registry Auth",
			"name": "X-Registry-Auth",
			"description": "A base64-encoded auth configuration to use when pulling a plugin from a registry. [See the authentication section for details.](#section/Authentication)",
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
						"Plugin"
					],
					"operation": [
						"Plugin Upgrade"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"Value\": [\n    null\n  ]\n}",
			"description": "Describes a permission accepted by the user upon installing the plugin.",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Plugin"
					],
					"operation": [
						"Plugin Upgrade"
					]
				}
			}
		},
];
