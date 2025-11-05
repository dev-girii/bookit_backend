import { Router } from 'express';
import { getAllExperiences, getExperienceById, getSlotsByExperienceId } from '../services/experienceService';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const experiences = await getAllExperiences();
    res.json(experiences);
  } catch (error) {
    console.error('Error fetching experiences:', error);
    res.status(500).json({ error: 'Failed to fetch experiences' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid experience ID' });
    }
    
    const experience = await getExperienceById(id);
    if (!experience) {
      return res.status(404).json({ error: 'Experience not found' });
    }
    
    res.json(experience);
  } catch (error) {
    console.error('Error fetching experience:', error);
    res.status(500).json({ error: 'Failed to fetch experience' });
  }
});

router.get('/:id/slots', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid experience ID' });
    }
    
    const slots = await getSlotsByExperienceId(id);
    res.json(slots);
  } catch (error) {
    console.error('Error fetching slots:', error);
    res.status(500).json({ error: 'Failed to fetch slots' });
  }
});

export default router;

