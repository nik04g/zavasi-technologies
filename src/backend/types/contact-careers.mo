module {
  public type Contact = {
    id : Nat;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Int;
  };

  public type Application = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    role : Text;
    coverLetter : Text;
    timestamp : Int;
  };
};
