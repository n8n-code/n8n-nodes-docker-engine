import type { INodeProperties } from 'n8n-workflow';

export const networkDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					]
				}
			},
			"options": [
				{
					"name": "Network List",
					"value": "Network List",
					"action": "List networks",
					"description": "Returns a list of networks. For details on the format, see [the network inspect endpoint](#operation/NetworkInspect).\n\nNote that it uses a different, smaller representation of a network than inspecting a single network. For example,\nthe list of containers attached to the network is not propagated in API versions 1.28 and up.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/networks"
						}
					}
				},
				{
					"name": "Network Create",
					"value": "Network Create",
					"action": "Create a network",
					"description": "Create a network",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/networks/create"
						}
					}
				},
				{
					"name": "Network Prune",
					"value": "Network Prune",
					"action": "Delete unused networks",
					"description": "Delete unused networks",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/networks/prune"
						}
					}
				},
				{
					"name": "Network Delete",
					"value": "Network Delete",
					"action": "Remove a network",
					"description": "Remove a network",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/networks/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Network Inspect",
					"value": "Network Inspect",
					"action": "Inspect a network",
					"description": "Inspect a network",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/networks/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Network Connect",
					"value": "Network Connect",
					"action": "Connect a container to a network",
					"description": "Connect a container to a network",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/networks/{{$parameter[\"id\"]}}/connect"
						}
					}
				},
				{
					"name": "Network Disconnect",
					"value": "Network Disconnect",
					"action": "Disconnect a container from a network",
					"description": "Disconnect a container from a network",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/networks/{{$parameter[\"id\"]}}/disconnect"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /networks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "JSON encoded value of the filters (a `map[string][]string`) to process on the networks list. Available filters:\n\n- `driver=<driver-name>` Matches a network's driver.\n- `id=<network-id>` Matches all or part of a network ID.\n- `label=<key>` or `label=<key>=<value>` of a network label.\n- `name=<network-name>` Matches all or part of a network name.\n- `scope=[\"swarm\"|\"global\"|\"local\"]` Filters networks by scope (`swarm`, `global`, or `local`).\n- `type=[\"custom\"|\"builtin\"]` Filters networks by type. The `custom` keyword returns all user-defined networks.\n",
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
						"Network"
					],
					"operation": [
						"Network List"
					]
				}
			}
		},
		{
			"displayName": "POST /networks/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "Attachable",
			"name": "Attachable",
			"type": "boolean",
			"default": true,
			"description": "Globally scoped network is manually attachable by regular containers from workers in swarm mode.",
			"routing": {
				"send": {
					"property": "Attachable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "Check Duplicate",
			"name": "CheckDuplicate",
			"type": "boolean",
			"default": true,
			"description": "Check for networks with duplicate names. Since Network is primarily keyed based on a random ID and not on the name, and network name is strictly a user-friendly alias to the network which is uniquely identified using ID, there is no guaranteed way to check for duplicates. CheckDuplicate is there to provide a best effort checking of any networks which has the same name but it is not guaranteed to catch all name collisions.",
			"routing": {
				"send": {
					"property": "CheckDuplicate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "Driver",
			"name": "Driver",
			"type": "string",
			"default": "bridge",
			"description": "Name of the network driver plugin to use.",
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
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "Enable I Pv 6",
			"name": "EnableIPv6",
			"type": "boolean",
			"default": true,
			"description": "Enable IPv6 on the network.",
			"routing": {
				"send": {
					"property": "EnableIPv6",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "IPAM",
			"name": "IPAM",
			"type": "json",
			"default": "{\n  \"Config\": [\n    null\n  ],\n  \"Driver\": \"default\",\n  \"Options\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "IPAM",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "Ingress",
			"name": "Ingress",
			"type": "boolean",
			"default": true,
			"description": "Ingress network is the network which provides the routing-mesh in swarm mode.",
			"routing": {
				"send": {
					"property": "Ingress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "Internal",
			"name": "Internal",
			"type": "boolean",
			"default": true,
			"description": "Restrict external access to the network.",
			"routing": {
				"send": {
					"property": "Internal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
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
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The network's name.",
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
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "Options",
			"type": "json",
			"default": "{}",
			"description": "Network specific options to be used by the drivers.",
			"routing": {
				"send": {
					"property": "Options",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Create"
					]
				}
			}
		},
		{
			"displayName": "POST /networks/prune",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Prune"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "Filters to process on the prune list, encoded as JSON (a `map[string][]string`).\n\nAvailable filters:\n- `until=<timestamp>` Prune networks created before this timestamp. The `<timestamp>` can be Unix timestamps, date formatted timestamps, or Go duration strings (e.g. `10m`, `1h30m`) computed relative to the daemon machine’s time.\n- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune networks with (or without, in case `label!=...` is used) the specified labels.\n",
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
						"Network"
					],
					"operation": [
						"Network Prune"
					]
				}
			}
		},
		{
			"displayName": "DELETE /networks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Network ID or name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /networks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Network ID or name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Inspect"
					]
				}
			}
		},
		{
			"displayName": "Verbose",
			"name": "verbose",
			"description": "Detailed inspect output for troubleshooting",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "verbose",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Inspect"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"description": "Filter the network by scope (swarm, global, or local)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "scope",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /networks/{id}/connect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Connect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Network ID or name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Connect"
					]
				}
			}
		},
		{
			"displayName": "POST /networks/{id}/connect<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Connect"
					]
				}
			}
		},
		{
			"displayName": "POST /networks/{id}/disconnect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Disconnect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Network ID or name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Disconnect"
					]
				}
			}
		},
		{
			"displayName": "Container",
			"name": "Container",
			"type": "string",
			"default": "",
			"description": "The ID or name of the container to disconnect from the network.",
			"routing": {
				"send": {
					"property": "Container",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Disconnect"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "Force",
			"type": "boolean",
			"default": true,
			"description": "Force the container to disconnect from the network.",
			"routing": {
				"send": {
					"property": "Force",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Network"
					],
					"operation": [
						"Network Disconnect"
					]
				}
			}
		},
];
