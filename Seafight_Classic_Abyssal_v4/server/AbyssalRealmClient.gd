extends Node
# Abyssal Dominion DEVELOPMENT-ONLY WebSocket client for Godot 4.
# One connection to either Global or Test. No renderer/movement dependency.
signal connected_to_realm(realm: String)
signal received_message(data: Dictionary)
signal connection_lost()
@export_enum("global", "test") var realm: String = "test"
@export var token: String = ""
var socket := WebSocketPeer.new()
var online := false
func _ready() -> void:
    set_process(true)

func connect_realm(new_realm: String, signed_token: String) -> Error:
    if new_realm != "global" and new_realm != "test":
        return ERR_INVALID_PARAMETER
    socket.close()
    socket = WebSocketPeer.new()
    realm = new_realm
    token = signed_token
    online = false
    var port := 8765 if realm == "global" else 8766
    return socket.connect_to_url("ws://127.0.0.1:" + str(port))

func _process(_delta: float) -> void:
    socket.poll()
    var state := socket.get_ready_state()
    if state == WebSocketPeer.STATE_OPEN:
        if not online:
            online = true
            _send({"type":"auth", "token":token})
            connected_to_realm.emit(realm)
        while socket.get_available_packet_count() > 0:
            var line := socket.get_packet().get_string_from_utf8()
            var parsed = JSON.parse_string(line)
            if parsed is Dictionary:
                received_message.emit(parsed)
    elif state == WebSocketPeer.STATE_CLOSED and online:
        online = false
        connection_lost.emit()

func _send(msg: Dictionary) -> void:
    if socket.get_ready_state() == WebSocketPeer.STATE_OPEN:
        socket.send_text(JSON.stringify(msg))

func send_chat(channel: String, message: String, target: String = "") -> void:
    _send({"type":"chat","channel":channel,"body":message,"target":target})

func set_destination(x: float, y: float) -> void:
    # Server drives movement, 2D / 3D renderers only display state.
    _send({"type":"move_intent","x":x,"y":y})

func disconnect_realm() -> void:
    socket.close()
    online = false
