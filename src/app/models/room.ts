import { GenderPreference, PropertyType, RoomType } from "./enum";
import { RoomLocation } from "./room-location";

export interface Room {
  id?: string;
  name: string;
  price: number;
  floor: number;
  roomSize: number;

  location: RoomLocation;

  // Amenities
  hasFan: boolean;
  hasAirConditioner: boolean;
  hasParking: boolean;
  hasPrivateBathroom: boolean;
  hasBalcony: boolean;
  hasKitchen: boolean;
  hasFridge: boolean;
  hasWashingMachine: boolean;
  hasTV: boolean;
  hasWiFi: boolean;
  hasElevator: boolean;

  // Room Rules
  maxOccupants: number;
  isPetFriendly: boolean;
  isSmokingAllowed: boolean;
  isSharedRoom: boolean;

  // Enums
  genderPreference: GenderPreference
  roomType: RoomType
  propertyType: PropertyType

  // Location info
  distanceToCenter: number;
  nearbyLandmarks: string[];

  // Payment
  isUtilityIncluded: boolean;
  depositRequired: boolean;
  minStayMonths: number;

  // Media
  hasPhotos: boolean;
  photoCount: number;
  hasVideoTour: boolean;

  // Status
  verifiedListing: boolean;

  // Dates
  availableFrom: string;
  availableTo: string;
  createdAt: string;
  lastUpdated: string;

  extraAttributes: Record<string, any>;
}
