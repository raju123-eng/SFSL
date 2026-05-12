import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import toast from 'react-hot-toast';
import { useAuth } from '@hooks/useAuth';
import { createDonation } from '@services/donationService';
import { compressImage, isImageFile } from '@utils/imageUtils';
import { useGeolocation } from '@hooks/useGeolocation';
import { FOOD_TYPES, MAP_CONFIG } from '@constants';
import Button from '@components/ui/Button';
import Input from '@components/ui/Input';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const STEPS = ['Food Details', 'Location', 'Photos', 'Review'];

const schema = z.object({
  foodName:     z.string().min(2, 'Food name is required'),
  quantity:     z.string().min(1, 'Quantity is required'),
  foodType:     z.string().min(1, 'Select a food type'),
  cookedTime:   z.string().optional(),
  expiryTime:   z.string().min(1, 'Expiry time is required'),
  pickupAddress: z.string().min(5, 'Enter a pickup address'),
  notes:        z.string().optional(),
});

// Click-to-set location on map
const LocationSelector = ({ onSelect }) => {
  useMapEvents({ click: (e) => onSelect(e.latlng) });
  return null;
};

const DonationForm = () => {
  const { userData } = useAuth();
  const [step, setStep] = useState(0);
  const [location, setLocation] = useState(null);
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const { location: geoLoc, loading: geoLoading, getLocation } = useGeolocation();

  const { register, handleSubmit, formState: { errors }, watch, trigger } = useForm({
    resolver: zodResolver(schema),
  });

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(isImageFile).slice(0, 4);
    const compressed = await Promise.all(validFiles.map(f => compressImage(f)));
    setImages(compressed);
    setPreviews(compressed.map(f => URL.createObjectURL(f)));
  };

  const handleGeolocate = () => {
    getLocation();
    if (geoLoc) setLocation({ lat: geoLoc.lat, lng: geoLoc.lng });
  };

  const goNext = async () => {
    const fieldsPerStep = [
      ['foodName', 'quantity', 'foodType', 'expiryTime'],
      ['pickupAddress'],
      [],
    ];
    const valid = await trigger(fieldsPerStep[step]);
    if (valid) setStep(s => s + 1);
  };

  const onSubmit = async (data) => {
    if (!location) return toast.error('Please select a pickup location on the map');
    setSubmitting(true);
    try {
      await createDonation(
        { ...data, donorId: userData.uid, lat: location.lat, lng: location.lng },
        images
      );
      toast.success('Donation posted successfully! 🎉');
      setStep(0);
    } catch (err) {
      toast.error(err.message || 'Failed to post donation');
    } finally {
      setSubmitting(false);
    }
  };

  const formData = watch();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 overflow-hidden">
      {/* Progress */}
      <div className="p-6 border-b border-dark-100 dark:border-dark-700">
        <div className="flex items-center gap-2 mb-2">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-2 ${i <= step ? 'text-primary-600 dark:text-primary-400' : 'text-dark-300 dark:text-dark-600'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                  ${i < step ? 'bg-primary-500 text-white' : i === step ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 ring-2 ring-primary-500' : 'bg-dark-100 dark:bg-dark-700 text-dark-400'}`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className="text-xs font-medium hidden sm:block">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-primary-500' : 'bg-dark-100 dark:bg-dark-700'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Step 0: Food Details */}
        {step === 0 && (
          <>
            <Input label="Food Name" placeholder="e.g. Biryani, Bread, Fruits" required
              error={errors.foodName?.message} {...register('foodName')} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Quantity" placeholder="e.g. 50 servings, 10kg" required
                error={errors.quantity?.message} {...register('quantity')} />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-dark-700 dark:text-dark-200">Food Type <span className="text-red-500">*</span></label>
                <select {...register('foodType')}
                  className="w-full rounded-xl border border-dark-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-100 py-2.5 px-3 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none">
                  <option value="">Select type…</option>
                  {FOOD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.foodType && <p className="text-xs text-red-500">⚠ {errors.foodType.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Cooked Time" type="datetime-local" {...register('cookedTime')} />
              <Input label="Expiry Time" type="datetime-local" required
                error={errors.expiryTime?.message} {...register('expiryTime')} />
            </div>
            <Input label="Notes (optional)" placeholder="Any special handling notes…"
              {...register('notes')} />
          </>
        )}

        {/* Step 1: Location */}
        {step === 1 && (
          <>
            <Input label="Pickup Address" placeholder="Full street address" required
              error={errors.pickupAddress?.message} {...register('pickupAddress')} />
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-dark-500">Click on the map to set pickup location</p>
              <button type="button" onClick={handleGeolocate}
                className="text-xs text-primary-500 hover:text-primary-600 font-semibold flex items-center gap-1">
                {geoLoading ? '📡 Getting…' : '📍 Use My Location'}
              </button>
            </div>
            <div className="h-72 rounded-xl overflow-hidden border border-dark-200 dark:border-dark-700">
              <MapContainer
                center={location ? [location.lat, location.lng] : MAP_CONFIG.DEFAULT_CENTER}
                zoom={location ? 14 : MAP_CONFIG.DEFAULT_ZOOM}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer url={MAP_CONFIG.TILE_URL} attribution={MAP_CONFIG.ATTRIBUTION} />
                <LocationSelector onSelect={(latlng) => setLocation({ lat: latlng.lat, lng: latlng.lng })} />
                {location && <Marker position={[location.lat, location.lng]} />}
              </MapContainer>
            </div>
            {location && (
              <p className="text-xs text-primary-500 font-medium">
                ✅ Location set: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
              </p>
            )}
          </>
        )}

        {/* Step 2: Photos */}
        {step === 2 && (
          <>
            <div>
              <label className="text-sm font-medium text-dark-700 dark:text-dark-200 block mb-2">Food Photos (up to 4)</label>
              <label className="block w-full border-2 border-dashed border-dark-300 dark:border-dark-600 rounded-xl p-8 text-center cursor-pointer hover:border-primary-400 transition-colors">
                <input type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
                <div className="text-3xl mb-2">📸</div>
                <p className="text-sm text-dark-500">Click to upload photos</p>
                <p className="text-xs text-dark-400 mt-1">Images will be compressed automatically</p>
              </label>
            </div>
            {previews.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {previews.map((src, i) => (
                  <img key={i} src={src} alt={`Preview ${i + 1}`} className="w-full h-32 object-cover rounded-xl" />
                ))}
              </div>
            )}
          </>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="space-y-4">
            <h4 className="font-bold text-dark-900 dark:text-white">Review Your Donation</h4>
            <div className="bg-dark-50 dark:bg-dark-900 rounded-xl p-4 space-y-2 text-sm">
              {[
                ['Food', formData.foodName],
                ['Quantity', formData.quantity],
                ['Type', formData.foodType],
                ['Expiry', formData.expiryTime],
                ['Address', formData.pickupAddress],
                ['Location', location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : '❌ Not set'],
                ['Photos', `${images.length} uploaded`],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <span className="font-semibold text-dark-500 w-20 shrink-0">{k}:</span>
                  <span className="text-dark-700 dark:text-dark-200">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="p-6 border-t border-dark-100 dark:border-dark-700 flex items-center justify-between">
        {step > 0 ? (
          <Button type="button" variant="secondary" onClick={() => setStep(s => s - 1)}>← Back</Button>
        ) : <div />}

        {step < STEPS.length - 1 ? (
          <Button type="button" onClick={goNext}>Next →</Button>
        ) : (
          <Button type="submit" loading={submitting}>🚀 Post Donation</Button>
        )}
      </div>
    </form>
  );
};

export default DonationForm;
