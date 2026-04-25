use tauri_plugin_shell::ShellExt;

mod commands;

pub use crate::commands::claude_code_sidecar;

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[tauri::command]
async fn hello(app: tauri::AppHandle, cmd: String, name: String) -> String {
    let sidecar_command = app
        .shell()
        .sidecar("claude-code-sidecar")
        .unwrap()
        .arg(cmd)
        .arg(name);
    let output = sidecar_command.output().await.unwrap();
    String::from_utf8(output.stdout).unwrap()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            greet,
            hello,
            claude_code_sidecar::invoke_app
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
