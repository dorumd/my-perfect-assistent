use tauri_plugin_shell::ShellExt;

#[tauri::command]
pub async fn invoke_app(app: tauri::AppHandle, cmd: String, name: String) -> String {
    let sidecar_command = app
        .shell()
        .sidecar("claude-code-sidecar")
        .unwrap()
        .arg(cmd)
        .arg(name);
    let output = sidecar_command.output().await.unwrap();
    String::from_utf8(output.stdout).unwrap()
}
