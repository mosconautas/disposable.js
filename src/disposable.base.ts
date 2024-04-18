import { IDisposable } from "./disposable";

export function disposable(dispose: () => void | Promise<void>): IDisposable {
    return Disposable.from(dispose);
}

export abstract class Disposable implements IDisposable, globalThis.Disposable, globalThis.AsyncDisposable {
    public abstract dispose(): void | Promise<void>;

    public [Symbol.dispose](): void {
        this.dispose();
    }

    public async [Symbol.asyncDispose](): Promise<void> {
        await this.dispose();
    }
}

export namespace Disposable {
    export function from<T>(dispose: () => T | Promise<T>) {
        const Class = class extends Disposable {
            public dispose(): void | Promise<void> {
                dispose();
            }
        };

        return new Class();
    }

    export function concat(disposables: IDisposable[]): IDisposable {
        return from(async () => {
            for (const disposable of disposables) {
                await disposable.dispose();
            }
        });
    }
}
