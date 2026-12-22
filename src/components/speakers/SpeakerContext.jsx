import { createContext } from 'react'

// default values for type sense
export const SpeakerContext = createContext({
  isModalOpen: false,
  openModal: () => {},
  closeModal: () => {},
  speakerID: 0,
  // eslint-disable-next-line no-unused-vars
  setSpeakerID: (_speakerID) => {},
  numSpeakers: 0,
  uniqueSpeakers: [],
  uniqueSpeakersSortedByFirstName: [],
})
