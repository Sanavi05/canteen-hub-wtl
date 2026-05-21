import Offer from '../models/Offer.js';

export const createOffer = async (req, res, next) => {
  try {
    const { code, discount_type, value, description, expiry, max_uses } = req.body;

    if (!code || !discount_type || !value || !expiry) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const offerExists = await Offer.findOne({ code: code.toUpperCase() });
    if (offerExists) {
      return res.status(400).json({ success: false, message: 'Offer code already exists' });
    }

    const offer = await Offer.create({
      code: code.toUpperCase(),
      discount_type,
      value,
      description: description || '',
      expiry: new Date(expiry),
      max_uses: max_uses || null,
    });

    res.status(201).json({ success: true, data: offer });
  } catch (error) {
    next(error);
  }
};

export const getOffers = async (req, res, next) => {
  try {
    const offers = await Offer.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: offers });
  } catch (error) {
    next(error);
  }
};

export const getActiveOffers = async (req, res, next) => {
  try {
    const offers = await Offer.find({
      is_active: true,
      expiry: { $gt: new Date() },
    }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: offers });
  } catch (error) {
    next(error);
  }
};

export const updateOffer = async (req, res, next) => {
  try {
    let offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({ success: false, message: 'Offer not found' });
    }

    offer = await Offer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: offer });
  } catch (error) {
    next(error);
  }
};

export const deleteOffer = async (req, res, next) => {
  try {
    const offer = await Offer.findByIdAndDelete(req.params.id);

    if (!offer) {
      return res.status(404).json({ success: false, message: 'Offer not found' });
    }

    res.status(200).json({ success: true, message: 'Offer deleted' });
  } catch (error) {
    next(error);
  }
};

export const validateOffer = async (req, res, next) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: 'Please provide offer code' });
    }

    const offer = await Offer.findOne({ code: code.toUpperCase() });

    if (!offer) {
      return res.status(404).json({ success: false, message: 'Offer not found' });
    }

    if (!offer.is_active) {
      return res.status(400).json({ success: false, message: 'Offer is not active' });
    }

    if (new Date() > offer.expiry) {
      return res.status(400).json({ success: false, message: 'Offer has expired' });
    }

    if (offer.max_uses && offer.used_count >= offer.max_uses) {
      return res.status(400).json({ success: false, message: 'Offer has reached maximum uses' });
    }

    res.status(200).json({
      success: true,
      message: 'Offer is valid',
      data: offer,
    });
  } catch (error) {
    next(error);
  }
};
