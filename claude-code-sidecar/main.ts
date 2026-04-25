import { argv, exit } from 'node:process';

export function hello(message: string): void {
  console.log(`Hello ${message}`);
}

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {  
  const command = argv[2];
    switch (command) {
      case 'hello':
        const message = argv[3];
        hello(message);
        break;
      default:
        console.error(`unknown command ${command}`);
        exit(1);
    }
}
