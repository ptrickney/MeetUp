export type Meetup = {
  id: string;
  slug: string;
  title: string;
  creator_name: string;
  start_date: string;
  end_date: string;
  hour_start: number;
  hour_end: number;
  created_at: string;
};

export type Participant = {
  id: string;
  meetup_id: string;
  name: string;
  created_at: string;
};

export type Availability = {
  id: string;
  participant_id: string;
  slot_date: string;
  slot_hour: number;
  created_at: string;
};

export type SlotKey = `${string}|${number}`;

export type OverlapSlot = {
  slot_date: string;
  slot_hour: number;
  count: number;
  names: string[];
};
