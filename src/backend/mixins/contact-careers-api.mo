import List "mo:core/List";
import Types "../types/contact-careers";
import ContactCareersLib "../lib/contact-careers";

mixin (
  contacts : List.List<Types.Contact>,
  applications : List.List<Types.Application>,
  nextContactId : { var value : Nat },
  nextApplicationId : { var value : Nat },
) {
  public func submitContact(
    name : Text,
    email : Text,
    subject : Text,
    message : Text,
  ) : async Bool {
    let entry = ContactCareersLib.submitContact(
      contacts,
      nextContactId.value,
      name,
      email,
      subject,
      message,
    );
    contacts.add(entry);
    nextContactId.value += 1;
    true;
  };

  public query func getContacts() : async [Types.Contact] {
    ContactCareersLib.getContacts(contacts);
  };

  public func submitApplication(
    name : Text,
    email : Text,
    phone : Text,
    role : Text,
    coverLetter : Text,
  ) : async Bool {
    let entry = ContactCareersLib.submitApplication(
      applications,
      nextApplicationId.value,
      name,
      email,
      phone,
      role,
      coverLetter,
    );
    applications.add(entry);
    nextApplicationId.value += 1;
    true;
  };

  public query func getApplications() : async [Types.Application] {
    ContactCareersLib.getApplications(applications);
  };
};
