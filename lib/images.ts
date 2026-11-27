const cloudinary = (asset: string, fallback: string) => {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  return cloud ? `https://res.cloudinary.com/${cloud}/image/upload/${asset}` : fallback
}

export const eventImages = {
  heroImage: "/raiz-hero.png",
  alejandraImage: cloudinary("raiz-renacer/alejandra", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85"),
  chefImage: cloudinary("raiz-renacer/chef", "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=85"),
  menuImages: [
    cloudinary("raiz-renacer/menu-tierra", "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1100&q=85"),
    cloudinary("raiz-renacer/menu-fuego", "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85"),
    cloudinary("raiz-renacer/menu-principal", "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85"),
    cloudinary("raiz-renacer/menu-postre", "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1100&q=85"),
  ],
  logoImage: cloudinary("raiz-renacer/logo", ""),
  textureImage: cloudinary("raiz-renacer/papel-textura", ""),
} as const
