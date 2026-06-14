import type { INodeProperties } from 'n8n-workflow';

export const execDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					]
				}
			},
			"options": [
				{
					"name": "Container Exec",
					"value": "Container Exec",
					"action": "Create an exec instance",
					"description": "Run a command inside a running container.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/exec"
						}
					}
				},
				{
					"name": "Exec Inspect",
					"value": "Exec Inspect",
					"action": "Inspect an exec instance",
					"description": "Return low-level information about an exec instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/exec/{{$parameter[\"id\"]}}/json"
						}
					}
				},
				{
					"name": "Exec Resize",
					"value": "Exec Resize",
					"action": "Resize an exec instance",
					"description": "Resize the TTY session used by an exec instance. This endpoint only works if `tty` was specified as part of creating and starting the exec instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/exec/{{$parameter[\"id\"]}}/resize"
						}
					}
				},
				{
					"name": "Exec Start",
					"value": "Exec Start",
					"action": "Start an exec instance",
					"description": "Starts a previously set up exec instance. If detach is true, this endpoint returns immediately after starting the command. Otherwise, it sets up an interactive session with the command.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/exec/{{$parameter[\"id\"]}}/start"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /containers/{id}/exec",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Attach Stderr",
			"name": "AttachStderr",
			"type": "boolean",
			"default": true,
			"description": "Attach to `stderr` of the exec command.",
			"routing": {
				"send": {
					"property": "AttachStderr",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Attach Stdin",
			"name": "AttachStdin",
			"type": "boolean",
			"default": true,
			"description": "Attach to `stdin` of the exec command.",
			"routing": {
				"send": {
					"property": "AttachStdin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Attach Stdout",
			"name": "AttachStdout",
			"type": "boolean",
			"default": true,
			"description": "Attach to `stdout` of the exec command.",
			"routing": {
				"send": {
					"property": "AttachStdout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Cmd",
			"name": "Cmd",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Command to run, as a string or array of strings.",
			"routing": {
				"send": {
					"property": "Cmd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Detach Keys",
			"name": "DetachKeys",
			"type": "string",
			"default": "",
			"description": "Override the key sequence for detaching a container. Format is a single character `[a-Z]` or `ctrl-<value>` where `<value>` is one of: `a-z`, `@`, `^`, `[`, `,` or `_`.",
			"routing": {
				"send": {
					"property": "DetachKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Env",
			"name": "Env",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of environment variables in the form `[\"VAR=value\", ...]`.",
			"routing": {
				"send": {
					"property": "Env",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Privileged",
			"name": "Privileged",
			"type": "boolean",
			"default": false,
			"description": "Runs the exec process with extended privileges.",
			"routing": {
				"send": {
					"property": "Privileged",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "Tty",
			"name": "Tty",
			"type": "boolean",
			"default": true,
			"description": "Allocate a pseudo-TTY.",
			"routing": {
				"send": {
					"property": "Tty",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "User",
			"type": "string",
			"default": "",
			"description": "The user, and optionally, group to run the exec process inside the container. Format is one of: `user`, `user:group`, `uid`, or `uid:gid`.",
			"routing": {
				"send": {
					"property": "User",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Container Exec"
					]
				}
			}
		},
		{
			"displayName": "GET /exec/{id}/json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Exec instance ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /exec/{id}/resize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Resize"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Exec instance ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Resize"
					]
				}
			}
		},
		{
			"displayName": "H",
			"name": "h",
			"description": "Height of the TTY session in characters",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "h",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Resize"
					]
				}
			}
		},
		{
			"displayName": "W",
			"name": "w",
			"description": "Width of the TTY session in characters",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "w",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Resize"
					]
				}
			}
		},
		{
			"displayName": "POST /exec/{id}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Start"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Exec instance ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Start"
					]
				}
			}
		},
		{
			"displayName": "Detach",
			"name": "Detach",
			"type": "boolean",
			"default": true,
			"description": "Detach from the command.",
			"routing": {
				"send": {
					"property": "Detach",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Start"
					]
				}
			}
		},
		{
			"displayName": "Tty",
			"name": "Tty",
			"type": "boolean",
			"default": true,
			"description": "Allocate a pseudo-TTY.",
			"routing": {
				"send": {
					"property": "Tty",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Exec"
					],
					"operation": [
						"Exec Start"
					]
				}
			}
		},
];
