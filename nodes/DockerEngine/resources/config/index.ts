import type { INodeProperties } from 'n8n-workflow';

export const configDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					]
				}
			},
			"options": [
				{
					"name": "Config List",
					"value": "Config List",
					"action": "List configs",
					"description": "List configs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/configs"
						}
					}
				},
				{
					"name": "Config Create",
					"value": "Config Create",
					"action": "Create a config",
					"description": "Create a config",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/configs/create"
						}
					}
				},
				{
					"name": "Config Delete",
					"value": "Config Delete",
					"action": "Delete a config",
					"description": "Delete a config",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/configs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Config Inspect",
					"value": "Config Inspect",
					"action": "Inspect a config",
					"description": "Inspect a config",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/configs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Config Update",
					"value": "Config Update",
					"action": "Update a Config",
					"description": "Update a Config",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/configs/{{$parameter[\"id\"]}}/update"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /configs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of the filters (a `map[string][]string`) to process on the configs list. Available filters:\n\n- `id=<config id>`\n- `label=<key> or label=<key>=value`\n- `name=<config name>`\n- `names=<config name>`\n",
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
						"Config"
					],
					"operation": [
						"Config List"
					]
				}
			}
		},
		{
			"displayName": "POST /configs/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Create"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "Data",
			"type": "string",
			"default": "",
			"description": "Base64-url-safe-encoded ([RFC 4648](https://tools.ietf.org/html/rfc4648#section-3.2))\nconfig data.\n",
			"routing": {
				"send": {
					"property": "Data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Create"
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
						"Config"
					],
					"operation": [
						"Config Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "User-defined name of the config.",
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
						"Config"
					],
					"operation": [
						"Config Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /configs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the config",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /configs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the config",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /configs/{id}/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID or name of the config",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Update"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The version number of the config object being updated. This is required to avoid conflicting writes.",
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
						"Config"
					],
					"operation": [
						"Config Update"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "Data",
			"type": "string",
			"default": "",
			"description": "Base64-url-safe-encoded ([RFC 4648](https://tools.ietf.org/html/rfc4648#section-3.2))\nconfig data.\n",
			"routing": {
				"send": {
					"property": "Data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Config"
					],
					"operation": [
						"Config Update"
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
						"Config"
					],
					"operation": [
						"Config Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "User-defined name of the config.",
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
						"Config"
					],
					"operation": [
						"Config Update"
					]
				}
			}
		},
];
