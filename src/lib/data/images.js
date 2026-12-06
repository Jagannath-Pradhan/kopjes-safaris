// Central place for placeholder photography. Replace with your own files in /public/images
// or Cloudinary URLs. Once an admin panel exists, each record stores its own image URL instead.
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1800`;

export const IMG = {
  savanna: u("1516426122078-c23e76319801"),
  lion: u("1547471080-7cc2caa01a7e"),
  elephant: u("1523805009345-7448845a9e53"),
  giraffe: u("1549366021-9f761d450615"),
  zebra: u("1568393691622-c7ba131d63b4"),
  leopard: u("1535338454770-8be927b5a00b"),
  vehicle: u("1489392191049-fc10c97e64b6"),
  camp: u("1521651201144-634f700b36ef"),
};
