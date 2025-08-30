import * as readline from 'node:readline'
import { stdin as input, stdout as output } from 'node:process'

class Tarea {
    id: number = 0
    descripcion: string;
    completada: boolean;
    constructor(id: number, descripcion: string,) {
        this.id = id;
        this.descripcion = descripcion;
        this.completada = false;
    };
    setComplete(): void {
        this.completada = true;
    }
}

class GestorDeTareas {
    name: string;
    listTareas: Tarea[];
    constructor(name : string) {
        this.listTareas = [];
        this.name = name;
    }
    agregarTarea(description: string): void {
        const newTask = new Tarea(this.listTareas.length + 1, description);
        this.listTareas.push(newTask);
    }
    listarTareas(): void {
        console.log(this.listTareas);
    }
    completarTarea(id: number): void {
        this.listTareas[id].completada = true;
    }
    eliminarTarea(id: number): void {
        this.listTareas.splice(id, 1)
    }
}

const rl = readline.createInterface({ input, output });
