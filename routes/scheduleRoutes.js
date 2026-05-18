import express from "express";
import {getDepots,getVehicles} from "../utils/apiClient.js";

import {optimizeTasks} from "../services/optimizationService.js";

const router = express.Router();

router.get("/schedule", async (req, res) => {
  try {
    const depots = await getDepots();
    const vehicles = await getVehicles();

    const result = depots.map((depot) => {
      const optimized = optimizeTasks(
        vehicles,
        depot.MechanicHours
      );

      return {
        depotId: depot.ID,
        mechanicHours: depot.MechanicHours,
        maxImpact: optimized.maxImpact,
        selectedTasks: optimized.selectedTasks
      };
    });

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});

export default router;