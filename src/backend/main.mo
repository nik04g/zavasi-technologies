import List "mo:core/List";
import Types "types/contact-careers";
import ContactCareersApi "mixins/contact-careers-api";

actor {
  let contacts = List.empty<Types.Contact>();
  let applications = List.empty<Types.Application>();
  let nextContactId = { var value : Nat = 0 };
  let nextApplicationId = { var value : Nat = 0 };

  include ContactCareersApi(contacts, applications, nextContactId, nextApplicationId);
};
