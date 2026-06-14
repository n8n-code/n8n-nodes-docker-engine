import type { INodeProperties } from 'n8n-workflow';

export const systemDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					]
				}
			},
			"options": [
				{
					"name": "System Ping",
					"value": "System Ping",
					"action": "Ping",
					"description": "This is a dummy endpoint you can use to test if the server is accessible.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/_ping"
						}
					}
				},
				{
					"name": "System Auth",
					"value": "System Auth",
					"action": "Check auth configuration",
					"description": "Validate credentials for a registry and, if available, get an identity token for accessing the registry without password.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/auth"
						}
					}
				},
				{
					"name": "System Events",
					"value": "System Events",
					"action": "Monitor events",
					"description": "Stream real-time events from the server.\n\nVarious objects within Docker report events when something happens to them.\n\nContainers report these events: `attach`, `commit`, `copy`, `create`, `destroy`, `detach`, `die`, `exec_create`, `exec_detach`, `exec_start`, `export`, `health_status`, `kill`, `oom`, `pause`, `rename`, `resize`, `restart`, `start`, `stop`, `top`, `unpause`, and `update`\n\nImages report these events: `delete`, `import`, `load`, `pull`, `push`, `save`, `tag`, and `untag`\n\nVolumes report these events: `create`, `mount`, `unmount`, and `destroy`\n\nNetworks report these events: `create`, `connect`, `disconnect`, `destroy`, `update`, and `remove`\n\nThe Docker daemon reports these events: `reload`\n\nServices report these events: `create`, `update`, and `remove`\n\nNodes report these events: `create`, `update`, and `remove`\n\nSecrets report these events: `create`, `update`, and `remove`\n\nConfigs report these events: `create`, `update`, and `remove`\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/events"
						}
					}
				},
				{
					"name": "System Info",
					"value": "System Info",
					"action": "Get system information",
					"description": "Get system information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/info"
						}
					}
				},
				{
					"name": "System Data Usage",
					"value": "System Data Usage",
					"action": "Get data usage information",
					"description": "Get data usage information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/system/df"
						}
					}
				},
				{
					"name": "System Version",
					"value": "System Version",
					"action": "Get version",
					"description": "Returns the version of Docker that is running and various information about the system that Docker is running on.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/version"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /_ping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Ping"
					]
				}
			}
		},
		{
			"displayName": "POST /auth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Auth"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Auth"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Auth"
					]
				}
			}
		},
		{
			"displayName": "Serveraddress",
			"name": "serveraddress",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "serveraddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Auth"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Auth"
					]
				}
			}
		},
		{
			"displayName": "GET /events",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Events"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "Show events created since this timestamp then stream new events.",
			"default": "",
			"type": "string",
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
						"System"
					],
					"operation": [
						"System Events"
					]
				}
			}
		},
		{
			"displayName": "Until",
			"name": "until",
			"description": "Show events created until this timestamp then stop streaming.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "until",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Events"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of filters (a `map[string][]string`) to process on the event list. Available filters:\n\n- `config=<string>` config name or ID\n- `container=<string>` container name or ID\n- `daemon=<string>` daemon name or ID\n- `event=<string>` event type\n- `image=<string>` image name or ID\n- `label=<string>` image or container label\n- `network=<string>` network name or ID\n- `node=<string>` node ID\n- `plugin`=<string> plugin name or ID\n- `scope`＝<string> local or swarm\n- `secret=<string>` secret name or ID\n- `service=<string>` service name or ID\n- `type=<string>` object to filter by, one of `container`, `image`, `volume`, `network`, `daemon`, `plugin`, `node`, `service`, `secret` or `config`\n- `volume=<string>` volume name\n",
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
						"System"
					],
					"operation": [
						"System Events"
					]
				}
			}
		},
		{
			"displayName": "GET /info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Info"
					]
				}
			}
		},
		{
			"displayName": "GET /system/df",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Data Usage"
					]
				}
			}
		},
		{
			"displayName": "GET /version",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"System"
					],
					"operation": [
						"System Version"
					]
				}
			}
		},
];
