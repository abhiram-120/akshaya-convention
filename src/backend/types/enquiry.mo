module {
  public type VenueChoice = {
    #AkshayaConvention;
    #AkshayaGrand;
  };

  public type Enquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    eventDate : Text;
    venueChoice : VenueChoice;
    message : Text;
    createdAt : Int;
  };

  public type EnquiryInput = {
    name : Text;
    email : Text;
    phone : Text;
    eventDate : Text;
    venueChoice : VenueChoice;
    message : Text;
  };

  public type SubmitResult = {
    #ok : Nat;
    #err : Text;
  };
};
