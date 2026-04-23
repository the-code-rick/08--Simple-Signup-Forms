const Validate = (props) => {
	let error = {};

	if (!props.fullname) {
		error.fullname = 'Name is required.';
	}
	if (!props.email) {
		error.email = 'Email is required.';
	} else if (!/\S+@\S+\.\S+/.test(props.email)) {
		error.email = 'Emali is invalid.';
	}
	if (!props.password) {
		error.password =
			'Password is required to proceed.';
	} else if (props.password.length < 5) {
		error.password =
			'Password must be more than five character.';
	}
	return error;
};

export default Validate;
