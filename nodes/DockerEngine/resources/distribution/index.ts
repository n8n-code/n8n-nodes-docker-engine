import type { INodeProperties } from 'n8n-workflow';

export const distributionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Distribution"
					]
				}
			},
			"options": [
				{
					"name": "Distribution Inspect",
					"value": "Distribution Inspect",
					"action": "Get image information from the registry",
					"description": "Return image digest and platform information by contacting the registry.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/distribution/{{$parameter[\"name\"]}}/json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /distribution/{name}/json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribution"
					],
					"operation": [
						"Distribution Inspect"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Image name or id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribution"
					],
					"operation": [
						"Distribution Inspect"
					]
				}
			}
		},
];
