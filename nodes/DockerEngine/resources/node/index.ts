import type { INodeProperties } from 'n8n-workflow';

export const nodeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					]
				}
			},
			"options": [
				{
					"name": "Node List",
					"value": "Node List",
					"action": "List nodes",
					"description": "List nodes",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/nodes"
						}
					}
				},
				{
					"name": "Node Delete",
					"value": "Node Delete",
					"action": "Delete a node",
					"description": "Delete a node",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/nodes/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Node Inspect",
					"value": "Node Inspect",
					"action": "Inspect a node",
					"description": "Inspect a node",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/nodes/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Node Update",
					"value": "Node Update",
					"action": "Update a node",
					"description": "Update a node",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/nodes/{{$parameter[\"id\"]}}/update"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /nodes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "Filters to process on the nodes list, encoded as JSON (a `map[string][]string`).\n\nAvailable filters:\n- `id=<node id>`\n- `label=<engine label>`\n- `membership=`(`accepted`|`pending`)`\n- `name=<node name>`\n- `role=`(`manager`|`worker`)`\n",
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
						"Node"
					],
					"operation": [
						"Node List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /nodes/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID or name of the node",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Delete"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"description": "Force remove a node from the swarm",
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
						"Node"
					],
					"operation": [
						"Node Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /nodes/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID or name of the node",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /nodes/{id}/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the node",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Update"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The version number of the node object being updated. This is required to avoid conflicting writes.",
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
						"Node"
					],
					"operation": [
						"Node Update"
					]
				}
			}
		},
		{
			"displayName": "Availability",
			"name": "Availability",
			"type": "options",
			"default": "active",
			"description": "Availability of the node.",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Pause",
					"value": "pause"
				},
				{
					"name": "Drain",
					"value": "drain"
				}
			],
			"routing": {
				"send": {
					"property": "Availability",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Update"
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
						"Node"
					],
					"operation": [
						"Node Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "my-node",
			"description": "Name for the node.",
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
						"Node"
					],
					"operation": [
						"Node Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "Role",
			"type": "options",
			"default": "manager",
			"description": "Role of the node.",
			"options": [
				{
					"name": "Worker",
					"value": "worker"
				},
				{
					"name": "Manager",
					"value": "manager"
				}
			],
			"routing": {
				"send": {
					"property": "Role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Node"
					],
					"operation": [
						"Node Update"
					]
				}
			}
		},
];
