import Debug "mo:core/Debug";
import Time "mo:core/Time";
import EnquiryLib "../lib/enquiry";
import Types "../types/enquiry";

mixin (state : EnquiryLib.State) {
  public func submitEnquiry(input : Types.EnquiryInput) : async Types.SubmitResult {
    Debug.todo()
  };

  public query func getAllEnquiries() : async [Types.Enquiry] {
    Debug.todo()
  };

  public query func getEnquiryById(id : Nat) : async ?Types.Enquiry {
    Debug.todo()
  };
};
