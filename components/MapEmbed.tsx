"use client";

export default function MapEmbed() {
  return (
    <div className="w-full h-80 rounded-2xl overflow-hidden shadow-md">
      <iframe
        title="Cow Harbor Car Wash Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3014.5!2d-73.3432!3d40.9012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e83f0000000001%3A0x1!2sNorthport%2C%20NY%2011768!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
