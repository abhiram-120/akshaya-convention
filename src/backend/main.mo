import List "mo:core/List";
import EnquiryLib "lib/enquiry";
import EnquiryTypes "types/enquiry";
import EnquiryApi "mixins/enquiry-api";

actor {
  let enquiries = List.empty<EnquiryTypes.Enquiry>();
  let enquiryCounter = { var next : Nat = 0 };
  let enquiryState : EnquiryLib.State = { enquiries; counter = enquiryCounter };

  include EnquiryApi(enquiryState);
};

