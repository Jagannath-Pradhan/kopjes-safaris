export const countryHref = (country) => `/destinations/${country.slug}`;
export const destinationHref = (destination) => `/destinations/${destination.countrySlug}/${destination.slug}`;