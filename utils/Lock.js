export class Lock {
    _locked = false;
    async acquire() {
        while (this._locked) {
            await new Promise(resolve => setTimeout(resolve, 10));
        }
        this._locked = true;
    }
    release() {
        this._locked = false;
    }
}
//# sourceMappingURL=Lock.js.map