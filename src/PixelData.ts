import LWWMap from './LWWMap';

export type RGB = [red: number, green: number, blue: number];

export default class PixelData {
  readonly id: string;
  #data: LWWMap<RGB>;

  constructor(id: string = crypto.randomUUID()) {
    this.id = id;
    this.#data = new LWWMap(this.id, {});
  }

  /**
   * Returns a stringified version of the given coordinates.
   * @param x X coordinate.
   * @param y Y coordinate.
   * @returns Stringified version of the coordinates.
   */
  static key(x: number, y: number) {
    return `${x},${y}`;
  }

  // calls the get value getter in LWWMap
  get value() {
    return this.#data.value;
  }

  // calls the get state getter in LWWMap
  get state() {
    return this.#data.state;
  }

  // calls the LWWMap set method
  set(x: number, y: number, value: RGB) {
    const key = PixelData.key(x, y);
    this.#data.set(key, value);
  }

  // get register for associated key with a default to white
  get(x: number, y: number): RGB {
    const key = PixelData.key(x, y);

    const register = this.#data.get(key);
    return register ?? [255, 255, 255];
  }

  // calls the LWWMap delete method
  delete(x: number, y: number) {
    const key = PixelData.key(x, y);
    this.#data.delete(key);
  }

  // calls the LWWMap merge method
  merge(state: PixelData['state']) {
    this.#data.merge(state);
  }
}
