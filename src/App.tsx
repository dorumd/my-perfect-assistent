import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import { Command } from "@tauri-apps/plugin-shell";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  async function greetFromJsInvokedSidecar() {
    const command = Command.sidecar("binaries/claude-code-sidecar", [
      "hello",
      name + " direct js sidecar",
    ]);
    const output = await command.execute();
    setGreetMsg(output.stdout);
  }

  async function greetFromSidecar() {
    setGreetMsg(await invoke("hello", { cmd: "hello", name: name }));
  }

  async function greetFromApp() {
    setGreetMsg(
      await invoke("invoke_app", {
        cmd: "hello",
        name: name + " from rust + sidecar",
      }),
    );
  }

  return (
    <main className="container">
      <h1>Welcome to Tauri + React</h1>

      <div className="row">
        <a href="https://vite.dev" target="_blank">
          <img src="/vite.svg" className="logo vite" alt="Vite logo" />
        </a>
        <a href="https://tauri.app" target="_blank">
          <img src="/tauri.svg" className="logo tauri" alt="Tauri logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <p>Click on the Tauri, Vite, and React logos to learn more.</p>

      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter a name..."
        />
        <button type="submit">Greet</button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            greetFromSidecar();
          }}
        >
          Greet from sidecard
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            greetFromApp();
          }}
        >
          Greet from app
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            greetFromJsInvokedSidecar();
          }}
        >
          Greet from JS invoked sidecar
        </button>
      </form>
      <p>{greetMsg}</p>
    </main>
  );
}

export default App;
