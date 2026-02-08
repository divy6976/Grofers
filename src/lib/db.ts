import mongoose from "mongoose";

let cache = global.mongoose;

if (!cache) {
    