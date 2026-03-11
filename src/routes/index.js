import { Router } from "express";
import feriadosRoutes from "./feriados.routes.js";
import bancosRoutes from "./bancos.routes.js";

const router = Router();

router.use("/feriados", feriadosRoutes);
router.use("/bancos", bancosRoutes);

export default router;

5.2 src/routes/feriados.routes.js

import { Router } from "express";
import { getFeriadosByAno } from "../controllers/feriados.controller.js";

const router = Router();

/**
 * @openapi
 * /api/v1/feriados/{ano}:
 *   get:
 *     summary: "Lista feriados nacionais do Brasil por ano (fonte: BrasilAPI)"
 *     parameters:
 *       - in: path
 *         name: ano
 *         required: true
 *         schema:
 *           type: integer
 *           example: 2026
 *     responses:
 *       200:
 *         description: "Lista de feriados"
 */

router.get("/:ano", getFeriadosByAno);

export default router;
