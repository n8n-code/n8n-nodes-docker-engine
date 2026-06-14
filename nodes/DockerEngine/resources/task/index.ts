import type { INodeProperties } from 'n8n-workflow';

export const taskDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					]
				}
			},
			"options": [
				{
					"name": "Task List",
					"value": "Task List",
					"action": "List tasks",
					"description": "List tasks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks"
						}
					}
				},
				{
					"name": "Task Inspect",
					"value": "Task Inspect",
					"action": "Inspect a task",
					"description": "Inspect a task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Task List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of the filters (a `map[string][]string`) to process on the tasks list. Available filters:\n\n- `desired-state=(running | shutdown | accepted)`\n- `id=<task id>`\n- `label=key` or `label=\"key=value\"`\n- `name=<task name>`\n- `node=<node id or name>`\n- `service=<service name>`\n",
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
						"Task"
					],
					"operation": [
						"Task List"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Task Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the task",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Task"
					],
					"operation": [
						"Task Inspect"
					]
				}
			}
		},
];
