abstract class Loginblocstate {}

// LoginBlocState.dart
abstract class LoginBlocState {}

class LoginInitial extends LoginBlocState {}

class LoginLoading extends LoginBlocState {}

class LoginSuccess extends LoginBlocState {
  final String message;
  LoginSuccess({this.message = 'Login exitoso'});
}

class LoginError extends LoginBlocState {
  final String error;
  LoginError(this.error);
}
