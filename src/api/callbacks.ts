import { Router, Request, Response } from 'express';
import { spacesService } from '../services/spaces.js';

export const callbacksRouter = Router({ mergeParams: true });

// POST /api/v1/organizations/:slug/callbacks - Schedule a follow-up callback
callbacksRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const {
      lead_name,
      leadName,
      name,
      lead_phone,
      leadPhone,
      phone,
      callback_time,
      callbackTime,
      reason,
      call_run_id,
      callRunId,
    } = req.body;

    const prospectName = lead_name || leadName || name;
    const prospectPhone = lead_phone || leadPhone || phone;
    const agreedTime = callback_time || callbackTime;

    if (!prospectPhone) {
      return res.status(400).json({ success: false, error: 'lead_phone is required' });
    }
    if (!agreedTime) {
      return res.status(400).json({ success: false, error: 'callback_time is required' });
    }

    const result = await spacesService.scheduleCallback({
      organizationSlug: slug || 'awfis',
      leadName: prospectName ? String(prospectName) : 'Prospect',
      leadPhone: String(prospectPhone),
      callbackTime: String(agreedTime),
      reason: reason ? String(reason) : undefined,
      callRunId: call_run_id || callRunId ? String(call_run_id || callRunId) : undefined,
    });

    res.json(result);
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});
