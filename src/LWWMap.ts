import LWWRegister from './LWWRegister';

// value type
type Value<T> = {
  [key: string]: T;
};

// state type
type State<T> = {
  [key: string]: LWWRegister<T | null>['state'];
};

export default class LWWMap<T> {
  readonly id: string;
  // Private class field holding a map of the keys to LWW Register instances
  #data = new Map<string, LWWRegister<T | null>>();

  constructor(id: string, state: State<T>) {
    // id — this replica’s peer id (passed into each LWWRegister for local writes)
    // state — a plain object like { "12,34": ["peerA", 3, "red"], "5,6": ["peerB", 1, null] }
    // Saves id on the map
    this.id = id;

    // create a new register for each key in the initial state
    for (const [key, register] of Object.entries(state)) {
      this.#data.set(key, new LWWRegister(this.id, register));
    }
  }

  // Getter that iterates through the keys and gets each register’s value
  get value() {
    const value: Value<T> = {};

    // build up an object where each value is set to the value of the register at the corresponding key
    for (const [key, register] of this.#data.entries()) {
      if (register.value !== null) value[key] = register.value;
    }

    return value;
  }

  // Getter that builds up a map from each register’s state
  get state() {
    const state: State<T> = {};

    // build up an object where each value is set to the full state of the register at the corresponding key
    for (const [key, register] of this.#data.entries()) {
      if (register) state[key] = register.state;
    }

    return state;
  }

  // boolean indicating whether the map contains a given key
  // if the map contains a register at the given key, but the register contains null, the map is considered to not contain the key
  has(key: string) {
    return this.#data.get(key)?.value !== null;
  }

  // Get the register from the local map, and return its value if it has one
  get(key: string) {
    return this.#data.get(key)?.value;
  }

  // Call set to update an existing key, or instantiating a new LWW Register to add a new key
  set(key: string, value: T) {
    // get the register at the given key
    const register = this.#data.get(key);

    // if the register already exists, set the value
    if (register) register.set(value);
    // otherwise, instantiate a new `LWWRegister` with the value
    else this.#data.set(key, new LWWRegister(this.id, [this.id, 1, value]));
  }

  // Rather than fully removing the key from the map, we set the register value to null
  delete(key: string) {
    // first calls: this.#data.get(key) → the LWWRegister for that pixel (or undefined)
    // then calls: ?.set(null) → calls LWWRegister.set, not LWWMap.set
    // set the register to null, if it exists
    this.#data.get(key)?.set(null);
  }

  // recursively merge each key's register with the incoming state for that key
  merge(state: State<T>) {
    // iterate through the incoming state parameter rather than the local #data
    // For each key in the incoming state, we get the local register at that key
    for (const [key, remote] of Object.entries(state)) {
      const local = this.#data.get(key);

      // if the register already exists, peer is updating an existing key that we already know about, so we merge it with the incoming state
      if (local) local.merge(remote);
      // otherwise, the peer has added a new key to the map, so we instantiate a new `LWWRegister` with the incoming state
      else this.#data.set(key, new LWWRegister(this.id, remote));
    }
  }
}
