const mongoose = require('mongoose');

const isValidUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (error) {
    return false;
  }
};

const incidentSchema = new mongoose.Schema(
  {
    serviceName: {
      type: String,
      required: true,
      trim: true,
    },
    endpointUrl: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: isValidUrl,
        message: 'Please enter a valid URL',
      },
    },
    status: {
      type: String,
      enum: ['Operational', 'Degraded', 'Down'],
      default: 'Operational',
    },
    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Low',
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Incident', incidentSchema);
