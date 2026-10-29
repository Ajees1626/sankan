import { projectImg, extraImg } from './images'

export const galleryItems = [
  { id: 1, type: 'photos', image: projectImg(1), title: 'Living Room' },
  { id: 2, type: 'photos', image: projectImg(2), title: 'Kitchen' },
  { id: 3, type: 'videos', image: projectImg(3), title: 'Walkthrough' },
  { id: 4, type: 'drone', image: projectImg(4), title: 'Aerial View' },
  { id: 5, type: 'before-after', image: projectImg(5), title: 'Transformation' },
  { id: 6, type: 'photos', image: projectImg(6), title: 'Bedroom' },
  { id: 7, type: '360', image: projectImg(7), title: '360 Tour' },
  { id: 8, type: 'photos', image: projectImg(8), title: 'Office' },
  { id: 9, type: 'drone', image: projectImg(9), title: 'Restaurant' },
  { id: 10, type: 'photos', image: projectImg(10), title: 'Wardrobe' },
  { id: 11, type: 'before-after', image: extraImg(1), title: 'Before After' },
  { id: 12, type: 'photos', image: projectImg(11), title: 'Apartment' },
  { id: 13, type: 'photos', image: projectImg(12), title: 'Showroom' },
  { id: 14, type: 'photos', image: extraImg(2), title: 'Detail' },
  { id: 15, type: 'photos', image: extraImg(3), title: 'Finishing' },
]

export const galleryFilters = ['All', 'Photos', 'Videos', '360 Tour', 'Drone', 'Before After']
