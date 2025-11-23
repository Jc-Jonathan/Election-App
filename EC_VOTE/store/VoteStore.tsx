// VoteStore.ts
import { create } from 'zustand';

interface Candidate {
  _id: string;
  name: string;
  party: string;
  image: string;
  position: string;
  votes: number; // Number of votes
}

interface VoteStore {
  candidates: Candidate[];
  vote: (candidateId: string) => void;
  setCandidates: (candidates: Candidate[]) => void;
}

export const useVoteStore = create<VoteStore>((set) => ({
  candidates: [],

  vote: (candidateId) => {
    set((state) => ({
      candidates: state.candidates.map((candidate) =>
        candidate._id === candidateId
          ? { ...candidate, votes: candidate.votes + 1 }
          : candidate
      ),
    }));
  },

  setCandidates: (candidates) => set({ candidates }),
}));
