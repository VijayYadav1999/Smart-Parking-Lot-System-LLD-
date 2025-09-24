export class Lock {
    private _locked = false;
    async acquire(): Promise<void> {
        while (this._locked) {
            await new Promise(resolve => setTimeout(resolve, 10));
        }
        this._locked = true;
    }
    release() {
        this._locked = false;
    }
}
