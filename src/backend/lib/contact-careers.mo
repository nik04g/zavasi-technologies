import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/contact-careers";

module {
  public func submitContact(
    contacts : List.List<Types.Contact>,
    nextId : Nat,
    name : Text,
    email : Text,
    subject : Text,
    message : Text,
  ) : Types.Contact {
    {
      id = nextId;
      name;
      email;
      subject;
      message;
      timestamp = Time.now();
    };
  };

  public func submitApplication(
    applications : List.List<Types.Application>,
    nextId : Nat,
    name : Text,
    email : Text,
    phone : Text,
    role : Text,
    coverLetter : Text,
  ) : Types.Application {
    {
      id = nextId;
      name;
      email;
      phone;
      role;
      coverLetter;
      timestamp = Time.now();
    };
  };

  public func getContacts(contacts : List.List<Types.Contact>) : [Types.Contact] {
    contacts.toArray();
  };

  public func getApplications(applications : List.List<Types.Application>) : [Types.Application] {
    applications.toArray();
  };
};
