import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Task Logs",
					"value": "Task Logs",
					"action": "Get task logs",
					"description": "Get `stdout` and `stderr` logs from a task.\n\n**Note**: This endpoint works only for services with the `json-file` or `journald` logging drivers.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"id\"]}}/logs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /tasks/{id}/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Task Logs"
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
						"Default"
					],
					"operation": [
						"Task Logs"
					]
				}
			}
		},
		{
			"displayName": "Details",
			"name": "details",
			"description": "Show task context and extra details provided to logs.",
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
						"Default"
					],
					"operation": [
						"Task Logs"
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
						"Default"
					],
					"operation": [
						"Task Logs"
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
						"Default"
					],
					"operation": [
						"Task Logs"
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
						"Default"
					],
					"operation": [
						"Task Logs"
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
						"Default"
					],
					"operation": [
						"Task Logs"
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
						"Default"
					],
					"operation": [
						"Task Logs"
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
						"Default"
					],
					"operation": [
						"Task Logs"
					]
				}
			}
		},
];
