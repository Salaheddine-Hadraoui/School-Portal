import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import GoBackBtn from "../../components/GoBackBtn";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents } from "../../sotre/slices/EventSlice";

import { FileImage } from "lucide-react";
import { showNotify } from "../../sotre/slices/NotificationToast";

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
}
export default function AddEventPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [errorsForm, setErrorsForm] = useState({});
  const [event, setEvent] = useState({
    title: "",
    description: "",
    details: "",
    date: "",
    time: "",
    location: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setEvent({ ...event, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", event.title);
    formData.append("description", event.description);
    formData.append("details", event.details);
    formData.append("date", event.date);
    formData.append("time", event.time);
    formData.append("location", event.location);
    formData.append("image", event.image);

    const res = await dispatch(
      fetchEvents({
        urlApi: "adminOnly/addnewEvent",
        eventInfo: formData,
        methodHTTP: "POST",
        isFormData: true,
      })
    );
    console.log(res);
    if (res.payload.data.errors) {
      setErrorsForm(res.payload.data.errors);
      dispatch(
        showNotify({
          title: "Avertissement",
          text: "Les valeurs que vous avez envoyées ne sont pas valides",
          success: false,
        })
      );
    } else if (res.payload.data.success) {
      setEvent({
        title: "",
        description: "",
        details: "",
        date: "",
        time: "",
        location: "",
        image: null,
      });
      navigate(-1);
      dispatch(
        showNotify({
          title: "Succès",
          text: "Événement ajouté avec succès",
          success: true,
        })
      );
    }
  };

  return (
    <div className="min-h-fit bg-gray-50 w-full py-2 px-2 sm:py-4 sm:px-4 md:py-6 md:px-6 lg:px-8">
      <div>
        <GoBackBtn />
      </div>

      <div className="w-full max-w-2xl md:max-w-3xl mx-auto relative">
        <form
          encType="multipart/form-data"
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-5 md:p-6 space-y-5"
        >
          {/* Header */}
          <div className="mb-4 text-center">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-blue-600">
              Créer un événement
            </h2>
            <p className="text-gray-600 mt-1 text-xs sm:text-sm md:text-base">
              Entrez les détails de l'événement ci-dessous
            </p>
          </div>

          {/* Inputs */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            {/* Titre */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-700">
                Titre de l'événement
              </label>
              <input
                type="text"
                name="title"
                required
                onChange={handleChange}
                value={event.title}
                className="mt-1 block w-full 
              px-2 py-1 text-xs 
              sm:px-3 sm:py-1.5 sm:text-sm 
              md:px-4 md:py-2 md:text-base 
              bg-gray-50 border border-gray-300 rounded-md 
              outline-0 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="Titre"
              />
              {errorsForm.title && (
                <p className="text-red-500 text-xs mt-1">{errorsForm.title}</p>
              )}
            </div>

            {/* Date & Heure */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="text-xs sm:text-sm font-medium text-gray-700">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  onChange={handleChange}
                  value={event.date}
                  className="mt-1 block w-full 
                px-2 py-1 text-xs 
                sm:px-3 sm:py-1.5 sm:text-sm 
                md:px-4 md:py-2 md:text-base 
                bg-gray-50 border border-gray-300 rounded-md 
                outline-0 focus:ring-2 focus:ring-blue-500 transition"
                />
                {errorsForm.date && (
                  <p className="text-red-500 text-xs mt-1">{errorsForm.date}</p>
                )}
              </div>

              <div>
                <label className="text-xs sm:text-sm font-medium text-gray-700">
                  Heure
                </label>
                <input
                  type="time"
                  name="time"
                  required
                  onChange={handleChange}
                  value={event.time}
                  className="mt-1 block w-full 
                px-2 py-1 text-xs 
                sm:px-3 sm:py-1.5 sm:text-sm 
                md:px-4 md:py-2 md:text-base 
                bg-gray-50 border border-gray-300 rounded-md 
                outline-0 focus:ring-2 focus:ring-blue-500 transition"
                />
                {errorsForm.time && (
                  <p className="text-red-500 text-xs mt-1">{errorsForm.time}</p>
                )}
              </div>
            </div>

            {/* Lieu */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-700">
                Lieu
              </label>
              <input
                type="text"
                name="location"
                required
                onChange={handleChange}
                value={event.location}
                className="mt-1 block w-full 
              px-2 py-1 text-xs 
              sm:px-3 sm:py-1.5 sm:text-sm 
              md:px-4 md:py-2 md:text-base 
              bg-gray-50 border border-gray-300 rounded-md 
              outline-0 focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Lieu"
              />
              {errorsForm.location && (
                <p className="text-red-500 text-xs mt-1">
                  {errorsForm.location}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                onChange={handleChange}
                value={event.description}
                rows="3"
                className="mt-1 block w-full 
              px-2 py-1 text-xs 
              sm:px-3 sm:py-1.5 sm:text-sm 
              md:px-4 md:py-2 md:text-base 
              bg-gray-50 border border-gray-300 rounded-md 
              outline-0 focus:ring-2 focus:ring-blue-500 resize-none transition"
                placeholder="Description de l'événement"
              />
              {errorsForm.description && (
                <p className="text-red-500 text-xs mt-1">
                  {errorsForm.description}
                </p>
              )}
            </div>

            {/* Détails */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-700">
                Détails
              </label>
              <textarea
                name="details"
                onChange={handleChange}
                value={event.details}
                rows="3"
                className="mt-1 block w-full 
              px-2 py-1 text-xs 
              sm:px-3 sm:py-1.5 sm:text-sm 
              md:px-4 md:py-2 md:text-base 
              bg-gray-50 border border-gray-300 rounded-md 
              outline-0 focus:ring-2 focus:ring-blue-500 resize-none transition"
                placeholder="Détails de l'événement"
              />
              {errorsForm.details && (
                <p className="text-red-500 text-xs mt-1">
                  {errorsForm.details}
                </p>
              )}
            </div>

            {/* Téléchargement d'image */}
            <div>
              <label className="text-xs sm:text-sm font-medium text-gray-700">
                Image
              </label>
              <label
                htmlFor="imageEvent"
                className="cursor-pointer mt-1 flex justify-center items-center px-3 pt-3 pb-4 
              border-2 border-dashed border-gray-300 rounded-md sm:rounded-lg hover:border-blue-500 
              transition text-center"
              >
                <div className="text-xs sm:text-sm md:text-base text-gray-600 space-y-1">
                  <FileImage size={30} className="mx-auto text-gray-400" />
                  <span className="block">
                    {event.image
                      ? event.image.name
                      : "Téléchargez ou glissez l'image"}
                  </span>
                  {event.image && (
                    <p className="text-gray-500 text-[10px] sm:text-xs">
                      {formatFileSize(event.image.size)}
                    </p>
                  )}
                  {!event.image && (
                    <p className="text-gray-400 text-[10px] sm:text-xs">
                      PNG, JPG, 10 Mo max
                    </p>
                  )}
                  {errorsForm.image && (
                    <p className="text-red-500 text-xs mt-1">
                      {errorsForm.image[0]}
                    </p>
                  )}
                  <input
                    id="imageEvent"
                    type="file"
                    name="image"
                    className="sr-only"
                    multiple
                    onChange={handleChange}
                  />
                </div>
              </label>
            </div>
          </div>

          {/* Bouton */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 sm:py-2.5 md:py-3 
            text-sm sm:text-base md:text-lg font-semibold rounded-md hover:bg-blue-700 
            outline-0 transition"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
