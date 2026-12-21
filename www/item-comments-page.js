import {
  mountItemComments
} from "./chunk-H3DCZELZ.js";
import "./chunk-CZ7CSFO4.js";

// larpblox_v8/item-comments-page.js
var id = new URLSearchParams(location.search).get("place") || "baseplate";
mountItemComments("game", id, document.getElementById("game-comments-host"));
