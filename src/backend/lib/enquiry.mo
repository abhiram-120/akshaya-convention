import Debug "mo:core/Debug";
import List "mo:core/List";
import Types "../types/enquiry";

module {
  public type State = {
    enquiries : List.List<Types.Enquiry>;
    counter : { var next : Nat };
  };

  public func submit(
    state : State,
    input : Types.EnquiryInput,
    now : Int
  ) : Types.SubmitResult {
    Debug.todo()
  };

  public func getAll(state : State) : [Types.Enquiry] {
    Debug.todo()
  };

  public func getById(state : State, id : Nat) : ?Types.Enquiry {
    Debug.todo()
  };
};
