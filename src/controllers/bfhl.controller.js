// // import { EMAIL } from "../constants/config.js";
// // import { fibonacci } from "../../utils/fibonacci.js";
// // import { isPrime } from "../../utils/prime.js";
// // import { gcdArray } from "../../utils/gcd.js";
// // import { lcmArray } from "../../utils/lcm.js";
// // import { askAI } from "../services/ai.service.js";

// // const allowedKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];

// // export async function handleBFHL(req, res) {
// //   try {
// //     const keys = Object.keys(req.body);

// //     if (keys.length !== 1 || !allowedKeys.includes(keys[0])) {
// //       return res.status(400).json({
// //         is_success: false,
// //         error: "Invalid request format",
// //       });
// //     }

// //     const key = keys[0];
// //     const value = req.body[key];
// //     let data;

// //     if (key === "fibonacci") data = fibonacci(value);
// //     if (key === "prime") data = value.filter(isPrime);
// //     if (key === "hcf") data = gcdArray(value);
// //     if (key === "lcm") data = lcmArray(value);
// //     if (key === "AI") data = await askAI(value);

// //     res.status(200).json({
// //       is_success: true,
// //       official_email: EMAIL,
// //       data,
// //     });
// //   } catch (err) {
// //     res.status(500).json({
// //       is_success: false,
// //       error: "Internal server error",
// //     });
// //   }
// // }
// import { EMAIL } from "../constants/config.js";

// import { fibonacci } from "../utils/fibonacci.js";
// import { isPrime } from "../utils/prime.js";
// import { gcdArray } from "../utils/gcd.js";
// import { lcmArray } from "../utils/lcm.js";

// import { askAI } from "../services/ai.service.js";

// const allowedKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];

// export async function handleBFHL(req, res) {
//   try {
//     const keys = Object.keys(req.body);

//     if (keys.length !== 1 || !allowedKeys.includes(keys[0])) {
//       return res.status(400).json({
//         is_success: false,
//         error: "Invalid request format",
//       });
//     }

//     const key = keys[0];
//     const value = req.body[key];
//     let data;

//     if (key === "fibonacci") data = fibonacci(value);
//     if (key === "prime") data = value.filter(isPrime);
//     if (key === "hcf") data = gcdArray(value);
//     if (key === "lcm") data = lcmArray(value);
//     if (key === "AI") data = await askAI(value);

//     res.status(200).json({
//       is_success: true,
//       official_email: EMAIL,
//       data,
//     });
//   } catch (err) {
//     res.status(500).json({
//       is_success: false,
//       error: "Internal server error",
//     });
//   }
// }
import { EMAIL } from "../constants/config.js";

import { fibonacci } from "../utils/fibonacci.js";
import { isPrime } from "../utils/prime.js";
import { gcdArray } from "../utils/gcd.js";
import { lcmArray } from "../utils/lcm.js";

import { askAI } from "../services/ai.service.js";

const allowedKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];

export async function handleBFHL(req, res) {
  try {
    const keys = Object.keys(req.body || {});

    // must contain exactly one valid key
    if (keys.length !== 1 || !allowedKeys.includes(keys[0])) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid request format",
      });
    }

    const key = keys[0];
    const value = req.body[key];
    let data;

    // ---- FIBONACCI ----
    if (key === "fibonacci") {
      if (typeof value !== "number" || value < 0) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid input type for fibonacci",
        });
      }
      data = fibonacci(value);
    }

    // ---- PRIME ----
    if (key === "prime") {
      if (!Array.isArray(value)) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid input type for prime",
        });
      }
      data = value.filter(
        (num) => typeof num === "number" && isPrime(num)
      );
    }

    // ---- HCF ----
    if (key === "hcf") {
      if (!Array.isArray(value) || value.some(v => typeof v !== "number")) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid input type for hcf",
        });
      }
      data = gcdArray(value);
    }

    // ---- LCM ----
    if (key === "lcm") {
      if (!Array.isArray(value) || value.some(v => typeof v !== "number")) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid input type for lcm",
        });
      }
      data = lcmArray(value);
    }

    // ---- AI ----
    if (key === "AI") {
      if (typeof value !== "string" || value.trim() === "") {
        return res.status(400).json({
          is_success: false,
          error: "Invalid input type for AI",
        });
      }

      // askAI is already fail-safe
      data = await askAI(value);
    }

    return res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data,
    });

  } catch (err) {
    // LAST RESORT — should almost never happen now
    return res.status(500).json({
      is_success: false,
      error: "Internal server error",
    });
  }
}
