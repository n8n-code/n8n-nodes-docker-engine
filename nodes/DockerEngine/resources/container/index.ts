import type { INodeProperties } from 'n8n-workflow';

export const containerDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					]
				}
			},
			"options": [
				{
					"name": "Container Create",
					"value": "Container Create",
					"action": "Create a container",
					"description": "Create a container",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/create"
						}
					}
				},
				{
					"name": "Container List",
					"value": "Container List",
					"action": "List containers",
					"description": "Returns a list of containers. For details on the format, see [the inspect endpoint](#operation/ContainerInspect).\n\nNote that it uses a different, smaller representation of a container than inspecting a single container. For example,\nthe list of linked containers is not propagated .\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/json"
						}
					}
				},
				{
					"name": "Container Prune",
					"value": "Container Prune",
					"action": "Delete stopped containers",
					"description": "Delete stopped containers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/prune"
						}
					}
				},
				{
					"name": "Container Delete",
					"value": "Container Delete",
					"action": "Remove a container",
					"description": "Remove a container",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/containers/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Container Archive",
					"value": "Container Archive",
					"action": "Get an archive of a filesystem resource in a container",
					"description": "Get a tar archive of a resource in the filesystem of container id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/archive"
						}
					}
				},
				{
					"name": "Container Archive Info",
					"value": "Container Archive Info",
					"action": "Get information about files in a container",
					"description": "A response header `X-Docker-Container-Path-Stat` is return containing a base64 - encoded JSON object with some filesystem header information about the path.",
					"routing": {
						"request": {
							"method": "HEAD",
							"url": "=/containers/{{$parameter[\"id\"]}}/archive"
						}
					}
				},
				{
					"name": "Put Container Archive",
					"value": "Put Container Archive",
					"action": "Extract an archive of files or folders to a directory in a container",
					"description": "Upload a tar archive to be extracted to a path in the filesystem of container id.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/containers/{{$parameter[\"id\"]}}/archive"
						}
					}
				},
				{
					"name": "Container Attach",
					"value": "Container Attach",
					"action": "Attach to a container",
					"description": "Attach to a container to read its output or send it input. You can attach to the same container multiple times and you can reattach to containers that have been detached.\n\nEither the `stream` or `logs` parameter must be `true` for this endpoint to do anything.\n\nSee [the documentation for the `docker attach` command](https://docs.docker.com/engine/reference/commandline/attach/) for more details.\n\n### Hijacking\n\nThis endpoint hijacks the HTTP connection to transport `stdin`, `stdout`, and `stderr` on the same socket.\n\nThis is the response from the daemon for an attach request:\n\n```\nHTTP/1.1 200 OK\nContent-Type: application/vnd.docker.raw-stream\n\n[STREAM]\n```\n\nAfter the headers and two new lines, the TCP connection can now be used for raw, bidirectional communication between the client and server.\n\nTo hint potential proxies about connection hijacking, the Docker client can also optionally send connection upgrade headers.\n\nFor example, the client sends this request to upgrade the connection:\n\n```\nPOST /containers/16253994b7c4/attach?stream=1&stdout=1 HTTP/1.1\nUpgrade: tcp\nConnection: Upgrade\n```\n\nThe Docker daemon will respond with a `101 UPGRADED` response, and will similarly follow with the raw stream:\n\n```\nHTTP/1.1 101 UPGRADED\nContent-Type: application/vnd.docker.raw-stream\nConnection: Upgrade\nUpgrade: tcp\n\n[STREAM]\n```\n\n### Stream format\n\nWhen the TTY setting is disabled in [`POST /containers/create`](#operation/ContainerCreate), the stream over the hijacked connected is multiplexed to separate out `stdout` and `stderr`. The stream consists of a series of frames, each containing a header and a payload.\n\nThe header contains the information which the stream writes (`stdout` or `stderr`). It also contains the size of the associated frame encoded in the last four bytes (`uint32`).\n\nIt is encoded on the first eight bytes like this:\n\n```go\nheader := [8]byte{STREAM_TYPE, 0, 0, 0, SIZE1, SIZE2, SIZE3, SIZE4}\n```\n\n`STREAM_TYPE` can be:\n\n- 0: `stdin` (is written on `stdout`)\n- 1: `stdout`\n- 2: `stderr`\n\n`SIZE1, SIZE2, SIZE3, SIZE4` are the four bytes of the `uint32` size encoded as big endian.\n\nFollowing the header is the payload, which is the specified number of bytes of `STREAM_TYPE`.\n\nThe simplest way to implement this protocol is the following:\n\n1. Read 8 bytes.\n2. Choose `stdout` or `stderr` depending on the first byte.\n3. Extract the frame size from the last four bytes.\n4. Read the extracted size and output it on the correct output.\n5. Goto 1.\n\n### Stream format when using a TTY\n\nWhen the TTY setting is enabled in [`POST /containers/create`](#operation/ContainerCreate), the stream is not multiplexed. The data exchanged over the hijacked connection is simply the raw data from the process PTY and client's `stdin`.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/attach"
						}
					}
				},
				{
					"name": "Container Attach Websocket",
					"value": "Container Attach Websocket",
					"action": "Attach to a container via a websocket",
					"description": "Attach to a container via a websocket",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/attach/ws"
						}
					}
				},
				{
					"name": "Container Changes",
					"value": "Container Changes",
					"action": "Get changes on a container’s filesystem",
					"description": "Returns which files in a container's filesystem have been added, deleted,\nor modified. The `Kind` of modification can be one of:\n\n- `0`: Modified\n- `1`: Added\n- `2`: Deleted\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/changes"
						}
					}
				},
				{
					"name": "Container Export",
					"value": "Container Export",
					"action": "Export a container",
					"description": "Export the contents of a container as a tarball.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/export"
						}
					}
				},
				{
					"name": "Container Inspect",
					"value": "Container Inspect",
					"action": "Inspect a container",
					"description": "Return low-level information about a container.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/json"
						}
					}
				},
				{
					"name": "Container Kill",
					"value": "Container Kill",
					"action": "Kill a container",
					"description": "Send a POSIX signal to a container, defaulting to killing to the container.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/kill"
						}
					}
				},
				{
					"name": "Container Logs",
					"value": "Container Logs",
					"action": "Get container logs",
					"description": "Get `stdout` and `stderr` logs from a container.\n\nNote: This endpoint works only for containers with the `json-file` or `journald` logging driver.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/logs"
						}
					}
				},
				{
					"name": "Container Pause",
					"value": "Container Pause",
					"action": "Pause a container",
					"description": "Use the cgroups freezer to suspend all processes in a container.\n\nTraditionally, when suspending a process the `SIGSTOP` signal is used, which is observable by the process being suspended. With the cgroups freezer the process is unaware, and unable to capture, that it is being suspended, and subsequently resumed.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/pause"
						}
					}
				},
				{
					"name": "Container Rename",
					"value": "Container Rename",
					"action": "Rename a container",
					"description": "Rename a container",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/rename"
						}
					}
				},
				{
					"name": "Container Resize",
					"value": "Container Resize",
					"action": "Resize a container TTY",
					"description": "Resize the TTY for a container. You must restart the container for the resize to take effect.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/resize"
						}
					}
				},
				{
					"name": "Container Restart",
					"value": "Container Restart",
					"action": "Restart a container",
					"description": "Restart a container",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/restart"
						}
					}
				},
				{
					"name": "Container Start",
					"value": "Container Start",
					"action": "Start a container",
					"description": "Start a container",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/start"
						}
					}
				},
				{
					"name": "Container Stats",
					"value": "Container Stats",
					"action": "Get container stats based on resource usage",
					"description": "This endpoint returns a live stream of a container’s resource usage\nstatistics.\n\nThe `precpu_stats` is the CPU statistic of last read, which is used\nfor calculating the CPU usage percentage. It is not the same as the\n`cpu_stats` field.\n\nIf either `precpu_stats.online_cpus` or `cpu_stats.online_cpus` is\nnil then for compatibility with older daemons the length of the\ncorresponding `cpu_usage.percpu_usage` array should be used.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/stats"
						}
					}
				},
				{
					"name": "Container Stop",
					"value": "Container Stop",
					"action": "Stop a container",
					"description": "Stop a container",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/stop"
						}
					}
				},
				{
					"name": "Container Top",
					"value": "Container Top",
					"action": "List processes running inside a container",
					"description": "On Unix systems, this is done by running the `ps` command. This endpoint is not supported on Windows.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/containers/{{$parameter[\"id\"]}}/top"
						}
					}
				},
				{
					"name": "Container Unpause",
					"value": "Container Unpause",
					"action": "Unpause a container",
					"description": "Resume a container which has been paused.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/unpause"
						}
					}
				},
				{
					"name": "Container Update",
					"value": "Container Update",
					"action": "Update a container",
					"description": "Change various configuration options of a container without having to recreate it.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/update"
						}
					}
				},
				{
					"name": "Container Wait",
					"value": "Container Wait",
					"action": "Wait for a container",
					"description": "Block until a container stops, then returns the exit code.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/containers/{{$parameter[\"id\"]}}/wait"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /containers/create",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Assign the specified name to the container. Must match `/?[a-zA-Z0-9_-]+`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Create"
					]
				}
			}
		},
		{
			"displayName": "Host Config",
			"name": "HostConfig",
			"type": "string",
			"default": "{\"Binds\":[null],\"CapAdd\":[null],\"CapDrop\":[null],\"ConsoleSize\":[null],\"Dns\":[null],\"DnsOptions\":[null],\"DnsSearch\":[null],\"ExtraHosts\":[null],\"GroupAdd\":[null],\"Links\":[null],\"LogConfig\":{},\"Mounts\":[{\"BindOptions\":{},\"TmpfsOptions\":{},\"VolumeOptions\":{\"DriverConfig\":{},\"NoCopy\":false}}],\"OomScoreAdj\":500,\"RestartPolicy\":{},\"SecurityOpt\":[null],\"VolumesFrom\":[null]}",
			"description": "Container configuration that depends on the host we are running on",
			"routing": {
				"send": {
					"property": "HostConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Create"
					]
				}
			}
		},
		{
			"displayName": "Networking Config",
			"name": "NetworkingConfig",
			"type": "json",
			"default": "{}",
			"description": "This container's networking configuration.",
			"routing": {
				"send": {
					"property": "NetworkingConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Create"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container List"
					]
				}
			}
		},
		{
			"displayName": "All",
			"name": "all",
			"description": "Return all containers. By default, only running containers are shown",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "all",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Return this number of most recently created containers, including non-running ones.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container List"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Return the size of container as fields `SizeRw` and `SizeRootFs`.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container List"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "Filters to process on the container list, encoded as JSON (a `map[string][]string`). For example, `{\"status\": [\"paused\"]}` will only return paused containers. Available filters:\n\n- `ancestor`=(`<image-name>[:<tag>]`, `<image id>`, or `<image@digest>`)\n- `before`=(`<container id>` or `<container name>`)\n- `expose`=(`<port>[/<proto>]`|`<startport-endport>/[<proto>]`)\n- `exited=<int>` containers with exit code of `<int>`\n- `health`=(`starting`|`healthy`|`unhealthy`|`none`)\n- `id=<ID>` a container's ID\n- `isolation=`(`default`|`process`|`hyperv`) (Windows daemon only)\n- `is-task=`(`true`|`false`)\n- `label=key` or `label=\"key=value\"` of a container label\n- `name=<name>` a container's name\n- `network`=(`<network id>` or `<network name>`)\n- `publish`=(`<port>[/<proto>]`|`<startport-endport>/[<proto>]`)\n- `since`=(`<container id>` or `<container name>`)\n- `status=`(`created`|`restarting`|`running`|`removing`|`paused`|`exited`|`dead`)\n- `volume`=(`<volume name>` or `<mount point destination>`)\n",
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
						"Container"
					],
					"operation": [
						"Container List"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/prune",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Prune"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"description": "Filters to process on the prune list, encoded as JSON (a `map[string][]string`).\n\nAvailable filters:\n- `until=<timestamp>` Prune containers created before this timestamp. The `<timestamp>` can be Unix timestamps, date formatted timestamps, or Go duration strings (e.g. `10m`, `1h30m`) computed relative to the daemon machine’s time.\n- `label` (`label=<key>`, `label=<key>=<value>`, `label!=<key>`, or `label!=<key>=<value>`) Prune containers with (or without, in case `label!=...` is used) the specified labels.\n",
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
						"Container"
					],
					"operation": [
						"Container Prune"
					]
				}
			}
		},
		{
			"displayName": "DELETE /containers/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Delete"
					]
				}
			}
		},
		{
			"displayName": "V",
			"name": "v",
			"description": "Remove the volumes associated with the container.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "v",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Delete"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"description": "If the container is running, kill it before removing it.",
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
						"Container"
					],
					"operation": [
						"Container Delete"
					]
				}
			}
		},
		{
			"displayName": "Link",
			"name": "link",
			"description": "Remove the specified link associated with the container.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "link",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Archive"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Archive"
					]
				}
			}
		},
		{
			"displayName": "Path",
			"name": "path",
			"required": true,
			"description": "Resource in the container’s filesystem to archive.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "path",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Archive"
					]
				}
			}
		},
		{
			"displayName": "HEAD /containers/{id}/archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Archive Info"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Archive Info"
					]
				}
			}
		},
		{
			"displayName": "Path",
			"name": "path",
			"required": true,
			"description": "Resource in the container’s filesystem to archive.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "path",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Archive Info"
					]
				}
			}
		},
		{
			"displayName": "PUT /containers/{id}/archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Put Container Archive"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Put Container Archive"
					]
				}
			}
		},
		{
			"displayName": "Path",
			"name": "path",
			"required": true,
			"description": "Path to a directory in the container to extract the archive’s contents into. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "path",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Put Container Archive"
					]
				}
			}
		},
		{
			"displayName": "No Overwrite Dir Non Dir",
			"name": "noOverwriteDirNonDir",
			"description": "If “1”, “true”, or “True” then it will be an error if unpacking the given content would cause an existing directory to be replaced with a non-directory and vice versa.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "noOverwriteDirNonDir",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Put Container Archive"
					]
				}
			}
		},
		{
			"displayName": "PUT /containers/{id}/archive<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Put Container Archive"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/attach",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "Detach Keys",
			"name": "detachKeys",
			"description": "Override the key sequence for detaching a container.Format is a single character `[a-Z]` or `ctrl-<value>` where `<value>` is one of: `a-z`, `@`, `^`, `[`, `,` or `_`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "detachKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "Logs",
			"name": "logs",
			"description": "Replay previous logs from the container.\n\nThis is useful for attaching to a container that has started and you want to output everything since the container started.\n\nIf `stream` is also enabled, once all the previous output has been returned, it will seamlessly transition into streaming current output.\n",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "logs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "Stream",
			"name": "stream",
			"description": "Stream attached streams from the time the request was made onwards",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stream",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "Stdin",
			"name": "stdin",
			"description": "Attach to `stdin`",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stdin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "Stdout",
			"name": "stdout",
			"description": "Attach to `stdout`",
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
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "Stderr",
			"name": "stderr",
			"description": "Attach to `stderr`",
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
						"Container"
					],
					"operation": [
						"Container Attach"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/attach/ws",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "Detach Keys",
			"name": "detachKeys",
			"description": "Override the key sequence for detaching a container.Format is a single character `[a-Z]` or `ctrl-<value>` where `<value>` is one of: `a-z`, `@`, `^`, `[`, `,`, or `_`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "detachKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "Logs",
			"name": "logs",
			"description": "Return logs",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "logs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "Stream",
			"name": "stream",
			"description": "Return stream",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stream",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "Stdin",
			"name": "stdin",
			"description": "Attach to `stdin`",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stdin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "Stdout",
			"name": "stdout",
			"description": "Attach to `stdout`",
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
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "Stderr",
			"name": "stderr",
			"description": "Attach to `stderr`",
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
						"Container"
					],
					"operation": [
						"Container Attach Websocket"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/changes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Changes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Changes"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Export"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Export"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Inspect"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Inspect"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Return the size of container as fields `SizeRw` and `SizeRootFs`",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Inspect"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/kill",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Kill"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Kill"
					]
				}
			}
		},
		{
			"displayName": "Signal",
			"name": "signal",
			"description": "Signal to send to the container as an integer or string (e.g. `SIGINT`)",
			"default": "SIGKILL",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "signal",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Kill"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Logs"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Logs"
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
						"Container"
					],
					"operation": [
						"Container Logs"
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
						"Container"
					],
					"operation": [
						"Container Logs"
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
						"Container"
					],
					"operation": [
						"Container Logs"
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
						"Container"
					],
					"operation": [
						"Container Logs"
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
						"Container"
					],
					"operation": [
						"Container Logs"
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
						"Container"
					],
					"operation": [
						"Container Logs"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/pause",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Pause"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Pause"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/rename",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Rename"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Rename"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "New name for the container",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Rename"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/resize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Resize"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Resize"
					]
				}
			}
		},
		{
			"displayName": "H",
			"name": "h",
			"description": "Height of the tty session in characters",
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
						"Container"
					],
					"operation": [
						"Container Resize"
					]
				}
			}
		},
		{
			"displayName": "W",
			"name": "w",
			"description": "Width of the tty session in characters",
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
						"Container"
					],
					"operation": [
						"Container Resize"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/restart",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Restart"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Restart"
					]
				}
			}
		},
		{
			"displayName": "T",
			"name": "t",
			"description": "Number of seconds to wait before killing the container",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "t",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Restart"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Start"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Start"
					]
				}
			}
		},
		{
			"displayName": "Detach Keys",
			"name": "detachKeys",
			"description": "Override the key sequence for detaching a container. Format is a single character `[a-Z]` or `ctrl-<value>` where `<value>` is one of: `a-z`, `@`, `^`, `[`, `,` or `_`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "detachKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Start"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/stats",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Stats"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Stats"
					]
				}
			}
		},
		{
			"displayName": "Stream",
			"name": "stream",
			"description": "Stream the output. If false, the stats will be output once and then it will disconnect.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stream",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Stats"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Stop"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Stop"
					]
				}
			}
		},
		{
			"displayName": "T",
			"name": "t",
			"description": "Number of seconds to wait before killing the container",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "t",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Stop"
					]
				}
			}
		},
		{
			"displayName": "GET /containers/{id}/top",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Top"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Top"
					]
				}
			}
		},
		{
			"displayName": "Ps Args",
			"name": "ps_args",
			"description": "The arguments to pass to `ps`. For example, `aux`",
			"default": "-ef",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ps_args",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Top"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/unpause",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Unpause"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Unpause"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Update"
					]
				}
			}
		},
		{
			"displayName": "Restart Policy",
			"name": "RestartPolicy",
			"type": "json",
			"default": "{}",
			"description": "The behavior to apply when the container exits. The default is not to restart.\n\nAn ever increasing delay (double the previous delay, starting at 100ms) is added before each restart to prevent flooding the server.\n",
			"routing": {
				"send": {
					"property": "RestartPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Update"
					]
				}
			}
		},
		{
			"displayName": "POST /containers/{id}/wait",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Wait"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID or name of the container",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Wait"
					]
				}
			}
		},
		{
			"displayName": "Condition",
			"name": "condition",
			"description": "Wait until a container state reaches the given condition, either 'not-running' (default), 'next-exit', or 'removed'.",
			"default": "not-running",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "condition",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Container"
					],
					"operation": [
						"Container Wait"
					]
				}
			}
		},
];
