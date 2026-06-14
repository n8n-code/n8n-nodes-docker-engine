import type { INodeProperties } from 'n8n-workflow';

export const volumeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					]
				}
			},
			"options": [
				{
					"name": "Volume List",
					"value": "Volume List",
					"action": "List volumes",
					"description": "List volumes",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/volumes"
						}
					}
				},
				{
					"name": "Volume Create",
					"value": "Volume Create",
					"action": "Create a volume",
					"description": "Create a volume",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/volumes/create"
						}
					}
				},
				{
					"name": "Volume Prune",
					"value": "Volume Prune",
					"action": "Delete unused volumes",
					"description": "Delete unused volumes",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/volumes/prune"
						}
					}
				},
				{
					"name": "Volume Delete",
					"value": "Volume Delete",
					"action": "Remove a volume",
					"description": "Instruct the driver to remove the volume.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/volumes/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Volume Inspect",
					"value": "Volume Inspect",
					"action": "Inspect a volume",
					"description": "Inspect a volume",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/volumes/{{$parameter[\"name\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /volumes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "JSON encoded value of the filters (a `map[string][]string`) to\nprocess on the volumes list. Available filters:\n\n- `dangling=<boolean>` When set to `true` (or `1`), returns all\n   volumes that are not in use by a container. When set to `false`\n   (or `0`), only volumes that are in use by one or more\n   containers are returned.\n- `driver=<volume-driver-name>` Matches volumes based on their driver.\n- `label=<key>` or `label=<key>:<value>` Matches volumes based on\n   the presence of a `label` alone or a `label` and a value.\n- `name=<volume-name>` Matches all or part of a volume name.\n",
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
						"Volume"
					],
					"operation": [
						"Volume List"
					]
				}
			}
		},
		{
			"displayName": "POST /volumes/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Create"
					]
				}
			}
		},
		{
			"displayName": "Driver",
			"name": "Driver",
			"type": "string",
			"default": "local",
			"description": "Name of the volume driver to use.",
			"routing": {
				"send": {
					"property": "Driver",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Create"
					]
				}
			}
		},
		{
			"displayName": "Driver Opts",
			"name": "DriverOpts",
			"type": "json",
			"default": "{}",
			"description": "A mapping of driver options and values. These options are passed directly to the driver and are driver specific.",
			"routing": {
				"send": {
					"property": "DriverOpts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Create"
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
						"Volume"
					],
					"operation": [
						"Volume Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The new volume's name. If not specified, Docker generates a name.",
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
						"Volume"
					],
					"operation": [
						"Volume Create"
					]
				}
			}
		},
		{
			"displayName": "POST /volumes/prune",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Prune"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "Filters to process on the prune list, encoded as JSON (a `map[string][]string`).\n\nAvailable filters:\n- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune volumes with (or without, in case `label!=...` is used) the specified labels.\n",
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
						"Volume"
					],
					"operation": [
						"Volume Prune"
					]
				}
			}
		},
		{
			"displayName": "DELETE /volumes/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Volume name or ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Delete"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"description": "Force the removal of the volume",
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
						"Volume"
					],
					"operation": [
						"Volume Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /volumes/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Inspect"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Volume name or ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Volume"
					],
					"operation": [
						"Volume Inspect"
					]
				}
			}
		},
];
