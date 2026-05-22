import express, { Router, Request, Response } from 'express';
import User from '../../integrations/mongodb/models/User';
import { connectDB } from '../../integrations/mongodb/connection';
import { DutyLocation } from '../../utils/geolocation';

const router = Router();

// Middleware to verify admin
const verifyAdmin = async (req: Request, res: Response, next: Function) => {
  try {
    // For now, we'll allow all requests. In production, add JWT verification
    next();
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

// Get all officers
router.get('/', async (req: Request, res: Response) => {
  try {
    await connectDB();
    
    const officers = await User.find({ role: 'officer' }, {
      _id: 1,
      name: 1,
      badgeId: 1,
      rank: 1,
      station: 1,
      status: 1,
      assignedLocation: 1,
    });

    return res.status(200).json(officers);
  } catch (error) {
    console.error('Get officers error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Get single officer by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    await connectDB();
    
    const officer = await User.findById(req.params.id, {
      _id: 1,
      name: 1,
      badgeId: 1,
      rank: 1,
      station: 1,
      status: 1,
      assignedLocation: 1,
    });

    if (!officer) {
      return res.status(404).json({ message: 'Officer not found' });
    }

    return res.status(200).json(officer);
  } catch (error) {
    console.error('Get officer error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Assign location to officer
router.post('/:id/assign-location', verifyAdmin, async (req: Request, res: Response) => {
  try {
    await connectDB();
    
    const { id } = req.params;
    const { assignedLocation } = req.body;

    console.log('📨 Received request to assign location');
    console.log('   Officer ID:', id);
    console.log('   Location data:', JSON.stringify(assignedLocation, null, 2));

    if (!assignedLocation) {
      console.error('❌ No location data provided');
      return res.status(400).json({ message: 'Location data is required' });
    }

    // Validate location data
    if (!assignedLocation.id || !assignedLocation.name || 
        assignedLocation.latitude === undefined || 
        assignedLocation.longitude === undefined ||
        assignedLocation.radiusMeters === undefined) {
      console.error('❌ Invalid location data - missing required fields');
      return res.status(400).json({ 
        message: 'Invalid location data. Required fields: id, name, latitude, longitude, radiusMeters' 
      });
    }

    console.log('🔍 Attempting to find and update officer with ID:', id);
    const officer = await User.findByIdAndUpdate(
      id,
      { assignedLocation },
      { new: true }
    );

    console.log('Database update result:', officer ? '✅ Updated' : '❌ Not found');
    if (officer) {
      console.log('   Officer name:', officer.name);
      console.log('   Assigned location:', officer.assignedLocation);
    }

    if (!officer) {
      console.error('❌ Officer not found with ID:', id);
      return res.status(404).json({ message: 'Officer not found', debug: { searchedId: id } });
    }

    console.log('✅ Location assigned successfully');
    return res.status(200).json({
      message: 'Location assigned successfully',
      officer: {
        _id: officer._id,
        name: officer.name,
        badgeId: officer.badgeId,
        assignedLocation: officer.assignedLocation,
      }
    });
  } catch (error) {
    console.error('❌ Assign location error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

// Remove location from officer
router.post('/:id/remove-location', verifyAdmin, async (req: Request, res: Response) => {
  try {
    await connectDB();
    
    const { id } = req.params;

    const officer = await User.findByIdAndUpdate(
      id,
      { $unset: { assignedLocation: 1 } },
      { new: true }
    );

    if (!officer) {
      return res.status(404).json({ message: 'Officer not found' });
    }

    return res.status(200).json({
      message: 'Location removed successfully',
      officer: {
        _id: officer._id,
        name: officer.name,
        badgeId: officer.badgeId,
        assignedLocation: officer.assignedLocation,
      }
    });
  } catch (error) {
    console.error('Remove location error:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
});

export default router;
