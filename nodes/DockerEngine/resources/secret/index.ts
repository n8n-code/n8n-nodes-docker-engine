import type { INodeProperties } from 'n8n-workflow';

export const secretDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					]
				}
			},
			"options": [
				{
					"name": "Secret List",
					"value": "Secret List",
					"action": "List secrets",
					"description": "List secrets",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/secrets"
						}
					}
				},
				{
					"name": "Secret Create",
					"value": "Secret Create",
					"action": "Create a secret",
					"description": "Create a secret",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/secrets/create"
						}
					}
				},
				{
					"name": "Secret Delete",
					"value": "Secret Delete",
					"action": "Delete a secret",
					"description": "Delete a secret",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/secrets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Secret Inspect",
					"value": "Secret Inspect",
					"action": "Inspect a secret",
					"description": "Inspect a secret",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/secrets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Secret Update",
					"value": "Secret Update",
					"action": "Update a Secret",
					"description": "Update a Secret",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/secrets/{{$parameter[\"id\"]}}/update"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /secrets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "A JSON encoded value of the filters (a `map[string][]string`) to process on the secrets list. Available filters:\n\n- `id=<secret id>`\n- `label=<key> or label=<key>=value`\n- `name=<secret name>`\n- `names=<secret name>`\n",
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
						"Secret"
					],
					"operation": [
						"Secret List"
					]
				}
			}
		},
		{
			"displayName": "POST /secrets/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Create"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "Data",
			"type": "string",
			"default": "",
			"description": "Base64-url-safe-encoded ([RFC 4648](https://tools.ietf.org/html/rfc4648#section-3.2))\ndata to store as secret.\n\nThis field is only used to _create_ a secret, and is not returned by\nother endpoints.\n",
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
						"Secret"
					],
					"operation": [
						"Secret Create"
					]
				}
			}
		},
		{
			"displayName": "Driver",
			"name": "Driver",
			"type": "json",
			"default": "{\n  \"Name\": \"some-driver\",\n  \"Options\": {\n    \"OptionA\": \"value for driver-specific option A\",\n    \"OptionB\": \"value for driver-specific option B\"\n  }\n}",
			"description": "Driver represents a driver (network, logging, secrets).",
			"routing": {
				"send": {
					"property": "Driver",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Create"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "Labels",
			"type": "json",
			"default": "{\n  \"com.example.some-label\": \"some-value\",\n  \"com.example.some-other-label\": \"some-other-value\"\n}",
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
						"Secret"
					],
					"operation": [
						"Secret Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "User-defined name of the secret.",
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
						"Secret"
					],
					"operation": [
						"Secret Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /secrets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the secret",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /secrets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the secret",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /secrets/{id}/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID or name of the secret",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Update"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "The version number of the secret object being updated. This is required to avoid conflicting writes.",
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
						"Secret"
					],
					"operation": [
						"Secret Update"
					]
				}
			}
		},
		{
			"displayName": "Data",
			"name": "Data",
			"type": "string",
			"default": "",
			"description": "Base64-url-safe-encoded ([RFC 4648](https://tools.ietf.org/html/rfc4648#section-3.2))\ndata to store as secret.\n\nThis field is only used to _create_ a secret, and is not returned by\nother endpoints.\n",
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
						"Secret"
					],
					"operation": [
						"Secret Update"
					]
				}
			}
		},
		{
			"displayName": "Driver",
			"name": "Driver",
			"type": "json",
			"default": "{\n  \"Name\": \"some-driver\",\n  \"Options\": {\n    \"OptionA\": \"value for driver-specific option A\",\n    \"OptionB\": \"value for driver-specific option B\"\n  }\n}",
			"description": "Driver represents a driver (network, logging, secrets).",
			"routing": {
				"send": {
					"property": "Driver",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secret"
					],
					"operation": [
						"Secret Update"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "Labels",
			"type": "json",
			"default": "{\n  \"com.example.some-label\": \"some-value\",\n  \"com.example.some-other-label\": \"some-other-value\"\n}",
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
						"Secret"
					],
					"operation": [
						"Secret Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "User-defined name of the secret.",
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
						"Secret"
					],
					"operation": [
						"Secret Update"
					]
				}
			}
		},
];
