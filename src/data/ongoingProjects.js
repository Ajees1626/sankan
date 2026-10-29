import { projectImg, extraImg } from './images'

export const ongoingProjects = [
  {
    id: 'ongoing-villa-tenkasi',
    title: 'Luxury Villa',
    location: 'Tenkasi',
    startedDate: 'Jan 2026',
    progress: 80,
    expectedCompletion: '15 Aug 2026',
    thumbnail: projectImg(1),
    timeline: [
      { phase: 'Design', status: 'completed' },
      { phase: 'Civil', status: 'completed' },
      { phase: 'Electrical', status: 'completed' },
      { phase: 'Painting', status: 'in-progress' },
      { phase: 'Final Finish', status: 'pending' },
    ],
    weeklyPhotos: [extraImg(7), extraImg(8), extraImg(9)],
    droneImages: [projectImg(1)],
    videos: [],
  },
  {
    id: 'ongoing-apartment-chennai',
    title: 'Skyline Apartment',
    location: 'Chennai',
    startedDate: 'Mar 2026',
    progress: 45,
    expectedCompletion: '30 Sep 2026',
    thumbnail: projectImg(2),
    timeline: [
      { phase: 'Design', status: 'completed' },
      { phase: 'Civil', status: 'completed' },
      { phase: 'Electrical', status: 'in-progress' },
      { phase: 'Painting', status: 'pending' },
      { phase: 'Final Finish', status: 'pending' },
    ],
    weeklyPhotos: [extraImg(10), extraImg(11)],
    droneImages: [],
    videos: [],
  },
  {
    id: 'ongoing-office-madurai',
    title: 'Tech Park Office',
    location: 'Madurai',
    startedDate: 'Feb 2026',
    progress: 62,
    expectedCompletion: '20 Aug 2026',
    thumbnail: projectImg(3),
    timeline: [
      { phase: 'Design', status: 'completed' },
      { phase: 'Civil', status: 'completed' },
      { phase: 'Electrical', status: 'in-progress' },
      { phase: 'Painting', status: 'pending' },
      { phase: 'Final Finish', status: 'pending' },
    ],
    weeklyPhotos: [extraImg(12), extraImg(13)],
    droneImages: [projectImg(3)],
    videos: [],
  },
]

export function getOngoingById(id) {
  return ongoingProjects.find((p) => p.id === id)
}
