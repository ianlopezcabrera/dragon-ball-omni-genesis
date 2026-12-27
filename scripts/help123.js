// Contextual help only. It never writes application data or sends requests.
const helpFields123=Object.freeze({"v_custom125-kind":"El tipo adapta el cuestionario. No cambia una propuesta ya enviada.","v_custom125-summary":"Describe el contenido y su lugar en el mundo. No se convierte en contenido disponible al enviarlo.","v_custom125-effects":"Funcionamiento propuesto. El Staff fija los efectos definitivos.","v_custom125-destination":"Sugiere catálogo, tienda o ambos. La decisión final corresponde a la revisión.","v_custom125-price":"Precio orientativo en zenis. No se establece automáticamente.","v_custom125-raceRefs":"Razas compatibles sugeridas, no restricciones definitivas.","v_custom125-abilities":"Configura cada habilidad, con imagen, obtención y requisitos propios. Se revisa junto a la raza.","v_custom125-transforms":"Configura cada transformación con sus requisitos y efectos. Se incorpora al catálogo al aprobar la raza.","v_custom125-variants":"Variantes propuestas, no sus puntos ni probabilidades definitivos.","cap":"Puntos iniciales enteros positivos. No representan poder de pelea fijo.","applyBase125":"Actualiza únicamente la variante base; deja las demás intactas.","syncNarrative125":"Copia nombre, imagen y descripción a la entrada de raza vinculada.","blocked125":"Incorpora el contenido pero lo mantiene temporalmente no disponible. No elimina las fichas ni desbloqueos existentes.","variants125":"Añade variantes nuevas con su nombre, puntos y bonificación. No borra las anteriores.","abilities125":"Crea las habilidades raciales confirmadas al aprobar; no las asigna automáticamente a los personajes.","transforms125":"Crea las transformaciones confirmadas al aprobar; no se desbloquean automáticamente.","implementation125":"Al aprobar se incorpora el contenido con la configuración definitiva, o se vincula una entrada ya existente.","link125":"Vincula la propuesta a una entrada de catálogo existente.","category125":"Categoría real del catálogo, decidida en revisión.","price125":"Precio que se cobra en la tienda; el stock se configura por separado.","stock125":"Cantidad disponible en la tienda. -1 significa ilimitadas; 0, agotado.","shopCategory125":"Categoría de tienda que recibe el objeto.","description125":"Texto definitivo que aparecerá en el contenido incorporado. Puede adaptar la descripción propuesta.","jobActivity125":"Elige la actividad de trabajo ya configurada a la que corresponde la entrada del catálogo.","users125":"Selecciona cuentas por su identificador, no por el nombre escrito.","configureRace125":"Aplica edades, ki, géneros, rasgos y modos de variante seleccionados; desmarcar conserva la configuración existente.","kiRestricted125":"Si se activa, solo se ofrecen los tipos iniciales seleccionados y compatibles.","implementationNote125":"Nota visible sobre la decisión de implementación. No escribas información privada.","finalName125":"Nombre definitivo de la nueva entrada. Vacío mantiene el propuesto.","requirements125":"Requisitos narrativos definitivos. Los requisitos seleccionados se incorporan como condiciones comprobables cuando corresponda.","protected":"Reserva el acceso a futuras fichas para tu cuenta y las autorizadas. No modifica fichas existentes.",
 targets123:'Selecciona hasta 20 entradas para aplicar los mismos cambios en una sola operación.',
 trust123:'Confianza mínima exigida con el mentor en las vías que se añadan.',
 hours123:'Horas específicas de esta vía. Vacío mantiene las horas generales de la entrada o etapa.',
 cost123:'Coste que se cobra al aprobar el aprendizaje mediante esta vía.',
 requirements123:'Requisitos narrativos adicionales que debe revisar el Staff.',
 availabilityMode123:'Determina cuándo estará disponible esta entrada o mentor. No cambia sus otros requisitos de acceso.',
 availabilityDate123:'Fecha dentro de la cronología del rol, no del calendario real. La entrada se habilita cuando la fecha del rol alcanza este día.',
 availabilityEvent123:'La entrada estará disponible cuando se marque como ocurrido el acontecimiento seleccionado.',
 availabilitySaga123:'La saga seleccionada determina el desbloqueo según el modo elegido, al comenzar o al finalizar.',
 locations096:'Limita los lugares donde el mentor puede participar en entrenamientos que especifican ubicación. Déjalo vacío si no quieres limitar los lugares.',
 access096:'Condiciones narrativas para acceder al mentor. El Staff comprueba su cumplimiento durante la revisión. Escribir un requisito aquí no crea una condición numérica automática.',
 mentorStyle096:'Exige haber aprendido por completo el estilo seleccionado antes de acceder al mentor. En estilos por etapas exige alcanzar la última. Evita exigir un estilo que solo enseña este mismo mentor.',
 mentorTrust096:'Otro mentor con el que el personaje necesita tener confianza antes de acceder a este. No confundir con la confianza necesaria para aprender una técnica concreta.',
 mentorTrustMin096:'Porcentaje mínimo de confianza con el mentor previo seleccionado. Déjalo en 0 si no has seleccionado ninguno.',
 techTier:'Clasificación técnica de la entrada. Concentración utiliza sus propios factores de aprendizaje cuando corresponda.',
 techSub:'Etiquetas adicionales separadas por comas. No son requisitos automáticos.',
 techMultiplier:'Multiplicador de potencia de referencia para esta técnica. Dejar vacío si no se ha definido.',
 techCooldown:'Turnos de espera definidos para volver a usar la técnica en el rol. No introduce por sí solo un temporizador de entrenamiento.',
 turnKind:'Indica si el cooldown se cuenta en turnos propios del personaje o en turnos globales del combate.',
 initial:'Permite que esta entrada pueda estar disponible al crear el personaje, según su raza, variante y demás reglas iniciales.',
 autoInitial:'Asigna la entrada automáticamente durante la creación cuando se cumplen las reglas iniciales. No equivale a permitir que cualquier personaje la elija.',
 unavailable:'Bloquea la obtención de la entrada. Para programar el desbloqueo por fecha, acontecimiento o saga usa Disponibilidad narrativa del catálogo.',
 humanInitial:'Permite seleccionar este estilo como opción inicial de un humano. No completa automáticamente sus etapas posteriores.',
 requiresFreezer:'Marca el requisito de haber pertenecido al ejército de Freezer para las opciones iniciales que lo contemplan.',
 rewardNotes:'Información adicional sobre recompensas o limitaciones. El texto no concede estadísticas, Zenis ni habilidades automáticamente.',
 stageRequirements:'Texto de progresión del formato antiguo. Los estilos del sistema nuevo se configuran mediante su editor de etapas.',
 achievementStats:'Estadísticas sugeridas como recompensa al revisar el logro. No se conceden por rellenar este campo.',
 achievementZenis:'Zenis sugeridos como recompensa de este logro durante su revisión.',
 master:'Exige un maestro para registrar un entrenamiento con este método. No asigna un mentor concreto.',
 noMaster:'Impide usar un maestro al entrenar en esta ubicación.',
 companionMin:'Número mínimo de compañeros exigidos por el método.',
 companionMax:'Número máximo de compañeros permitidos. Vacío significa sin límite adicional.',
 route096:'Elige una de las vías que admite el objetivo y que cumple tu personaje. Sus horas y coste se aplican al informe.',
 teacher096:'Selecciona el mentor concreto cuando la vía admite cualquier mentor. Debe estar disponible y cumplir los requisitos y la confianza exigida.',
 maxUnits096:'Máximo de unidades permitidas por informe de actividad.',
 rollMin096:'Menor resultado permitido para la tirada de esta actividad.',
 rollMax096:'Mayor resultado permitido para la tirada de esta actividad.',
 bonusMax096:'Máxima bonificación de equipamiento permitida en esta actividad.'
});
const helpLabels123=Object.freeze({
 "Destinatarios":"Selecciona las cuentas o personajes que recibirán la misma distinción. La búsqueda no borra los seleccionados.",
 "Distinción":"El diseño y la edición disponibles de la recompensa que vas a otorgar.",
 "Tipo de destinatario":"Cuenta: la distinción pertenece al usuario. Personaje: la recibe una ficha concreta.",
 "Dedicatoria visible (opcional)":"Texto que acompaña a cada copia otorgada.",
 "Color del texto del distintivo":"Color de las letras que se muestran en el sello conmemorativo.",
 "Animar el degradado al pasar el ratón":"Desplaza el degradado al situar el cursor sobre el distintivo. En pantalla táctil se conserva el diseño sin depender del cursor.",
 "Orientación del degradado":"Dirección en la que se enlazan los colores del distintivo.",
 "Edición máxima (0 = ilimitada, 1 = única)":"Número máximo de copias que pueden emitirse; las retiradas siguen contando para conservar la numeración.",
 "Tipo de organización":"Describe qué clase de grupo es: clan, escuela de combate, ejército, gremio, empresa u otra agrupación según su finalidad.",

 'Tipo de estilo':'Sin etapas se aprende una única vez. Por etapas exige un informe de aprendizaje para obtenerlo y otros para avanzar hasta completar su progresión.',
 'Notas heredadas comunes':'Texto que no pudo dividirse con seguridad durante la migración del formato antiguo. Revísalo y distribúyelo entre los requisitos o efectos de las etapas cuando corresponda.',
 'Horas base de aprendizaje (opcional)':'Horas exigidas para esta etapa antes de aplicar los factores de raza, variante y potencial que correspondan. Una vía con horas específicas sustituye este valor. Vacío significa que la etapa no fija horas propias.',
 'Poder de pelea mínimo (opcional)':'Poder de pelea total mínimo comprobado al solicitar esta etapa. Vacío significa que no exige un poder mínimo propio.',
 'Requisitos y pruebas narrativas':'Describe lo que el personaje debe haber hecho para obtener esta etapa. El Staff revisa las pruebas del rol. Usa el poder mínimo u otras condiciones configurables si quieres una comprobación automática.',
 'Efectos y recompensas narrativas':'Describe lo que consigue el personaje con esta etapa. Este texto no aplica por sí solo multiplicadores, Zenis, estadísticas ni técnicas.',
 'Exigir también las condiciones generales de obtención':'Si lo activas, para avanzar se comprueban además las condiciones generales de obtención del estilo. Si lo desactivas, no se vuelven a exigir esas condiciones iniciales. Las restricciones generales de compatibilidad siguen vigentes.',
 'Confianza mínima (%)':'Porcentaje de confianza que el personaje necesita con el mentor de esta vía. Sin mentor no se exige confianza. Cero no elimina los requisitos de acceso del mentor.',
 'Horas específicas (opcional)':'Horas base propias de esta vía. Si se deja vacío, se utiliza la duración base de la etapa, si está definida. Las horas no se acumulan entre vías alternativas.',
 'Requisitos de esta vía':'Requisitos narrativos adicionales que se deben demostrar al seguir esta vía de aprendizaje. No sustituyen los requisitos generales de la etapa.',
 'Razas compatibles (vacío = todas)':'Limita qué razas pueden obtener esta entrada. Sin selección no existe una restricción de raza adicional.',
 'Variantes compatibles (opcional)':'Limita la obtención a las variantes seleccionadas. Deben pertenecer a las razas elegidas. Sin selección no añade restricciones de variante.',
 'Requisitos de ingreso':'Condiciones narrativas para solicitar el ingreso a la organización. No añaden membresías automáticamente.',
 'Confianza inicial':'Valor de confianza inicial configurado en la definición del mentor. No es la confianza mínima de una vía de aprendizaje ni modifica la confianza ya registrada de cada personaje.',
 'Fecha de desbloqueo':'Fecha del rol a partir de la cual queda disponible el contenido. No es una fecha del calendario real.',
 'Máximo de horas':'Máximo de horas definido para un informe de este método de entrenamiento.',
 'Turnos mínimos':'Turnos mínimos que debe justificar el informe cuando corresponda al método.',
 'Ganancia por hora o victoria':'Valor base de ganancia que utiliza el método al calcular la recompensa según duración o resultado.',
 'Ganancia por derrota':'Valor base de recompensa para una derrota, antes de aplicar las reglas del cálculo.',
 'Multiplicador de combate':'Factor de la ubicación que se aplica al cálculo de los combates cuando corresponda.',
 'Deshabilitar actividad':'Impide enviar nuevos informes de esta actividad. No elimina las recompensas ya concedidas.',
 'Unidades mínimas (acciones, horas, usos, etc.)':'Cantidad mínima que se debe realizar para registrar la actividad, según su unidad de medida.',
 'Requisitos y unidad de medida':'Explica qué debe hacer el personaje y cómo se cuentan las unidades del informe.'
});
const helpActions123=Object.freeze({
 'Asignar enseñanzas':'Añade una vía alternativa de aprendizaje con este mentor a varias técnicas o etapas. Conserva las vías ya configuradas.',
 'Disponibilidad masiva':'Aplica una misma fecha, acontecimiento, saga o estado a varias entradas sin cambiar sus requisitos.',
 'n080:availability':'Configura la disponibilidad narrativa de la entrada. Puede depender de la fecha del rol, de un acontecimiento o de una saga. No modifica sus requisitos de aprendizaje.',
 'conditionsEdit':'Configura comprobaciones automáticas como poder, estadísticas, raza o desbloqueos. Las condiciones narrativas escritas se siguen comprobando durante la revisión.',
 'activityConfig154':'Edita una actividad de rol, sus requisitos, límites y recompensa. No cambia informes ya aprobados.',
 'teacher-add159':'Añade una forma alternativa de aprender la técnica. Basta con cumplir una de las vías configuradas, además de los requisitos generales.',
 'addcondition':'Añade una condición comprobable al grupo de requisitos.',
 'Añadir vía':'Añade otra forma de aprender esta etapa. No es obligatorio cumplir todas las vías.',
 'Añadir etapa':'Añade una etapa posterior que solo se podrá solicitar tras obtener la anterior.',
 'Eliminar última etapa':'Retira la última etapa del editor. No se aplica hasta guardar. El servidor impide reducir la progresión por debajo de una etapa ya alcanzada.',
 'Quitar vía':'Retira esta alternativa de aprendizaje. Los cambios se aplican al guardar el estilo.'
});
function extraHelp123(label,input,title){
 const approval=label.closest('[data-custom-approval125]');
 const tips={bonus:'Bonificación de entrenamiento. Se suma a la de la variante complementaria si existe.',cap:'Presupuesto de estadísticas iniciales, no poder de pelea fijo.',applyBase125:'Activado modifica únicamente los puntos y la bonificación de la variante base existente. Desactivado los conserva.',syncNarrative125:'Activado copia nombre, descripción e imagen. Desactivado conserva los actuales.',configureRace125:'Activado aplica biología, ki y modos de selección. Desactivado conserva la configuración existente.',implementation125:'Crear incorpora una entrada nueva. Vincular asocia una existente sin modificarla. Catálogo y tienda también crea una oferta comprable.',link125:'Selecciona una entrada existente; no se crea otra ni se actualizan sus propiedades.',blocked125:'Activado bloquea nuevas obtenciones hasta habilitar el contenido. Desactivado permite obtenerlo si se cumplen los requisitos.',kiRestricted125:'Activado limita el ki inicial a los tipos compatibles seleccionados. Desactivado usa las reglas generales.',implementationNote125:'Describe cómo se incorpora el contenido. No sustituye la nota de resolución para el autor.'};
 if(approval&&Object.hasOwn(tips,input?.name))return tips[input.name];
 if(title==='Clase de variante'||title==='Variante secundaria (complemento opcional)')return 'Principal: base obligatoria. Secundaria: complemento opcional al crear la ficha, si está habilitado. Se usa el mayor presupuesto de puntos y se suman las bonificaciones. No es una transformación ni un desbloqueo posterior.';
 if(title==='Probabilidad (%) · opcional')return 'Solo se usa con selección aleatoria. Las probabilidades del grupo deben sumar 100 %, incluida la opción sin complemento si corresponde.';
 if(title==='Puntos iniciales'&&label.closest('.custom-row125'))return 'Presupuesto de estadísticas de esta variante. Al combinar dos se usa el mayor, no se suman. Vacío hereda el presupuesto base.';
 if(title==='Bonificación'&&label.closest('.custom-row125'))return 'Bonificación de entrenamiento. Se suma a la de la otra variante si se combinan. Vacío hereda la base.';
if(label.closest('[data-custom-help125]'))return label.closest('[data-custom-help125]').dataset.customHelp125||'';
 if(label.closest('.style123-stage')&&title==='Nombre')return 'Nombre que identifica esta etapa en el catálogo, la ficha y las solicitudes. No cambia el nombre del estilo.';
 if(label.closest('.style123-route')&&title==='Mentor')return 'Sin mentor permite aprender de forma autónoma. Cualquier mentor permite elegir uno que cumpla las condiciones. Un mentor concreto exige aprender con ese personaje.';
 if(label.closest('.style123-route')&&title.startsWith('Coste en '))return 'Zenis que se descuentan al aprobar el aprendizaje mediante esta vía. Vacío o cero significa sin coste. No se cobra al enviar el informe.';
 if(label.closest('#teachers159')){const key=input?.dataset.t159;return ({teacher:'Cualquier maestro permite escoger uno disponible que cumpla los requisitos. Sin maestro es aprendizaje autónomo. Un maestro concreto limita esta vía a ese mentor.',trust:helpLabels123['Confianza mínima (%)'],hours:'Horas base de aprendizaje de esta vía. Vacío no establece una duración específica de la vía.',cost:'Zenis descontados al aprobar el aprendizaje por esta vía. Vacío o cero no cobra nada.',requirements:'Condiciones narrativas propias de esta alternativa de aprendizaje. El Staff comprueba las pruebas.'})[key]||'';}
 const form=label.closest('form');
 if(form?.querySelector('[name=event]')&&form.querySelector('[name=saga]')&&form.querySelector('[name=date]')&&form.querySelector('[name=mode]')){if(input?.name==='mode'&&title==='Modo')return 'Selecciona cuándo estará disponible la entrada. Disponible permite obtenerla con sus requisitos habituales y No disponible bloquea su obtención.';if(input?.name==='event')return 'En el modo de desbloqueo por acontecimiento, debe marcarse como ocurrido para habilitar el contenido.';if(input?.name==='saga')return 'En un modo de desbloqueo por saga, se utiliza el inicio o la finalización de la saga seleccionada.';}
 if(input?.name==='requirements'&&label.closest('form')?.querySelector('[name=stylePlan123]'))return 'Requisitos narrativos generales de la entrada. El Staff comprueba su cumplimiento. Usa Requisitos condicionales para las comprobaciones automáticas.';
 return Object.hasOwn(helpFields123,input?.name)?helpFields123[input.name]:Object.hasOwn(helpLabels123,title)?helpLabels123[title]:'';
}

/* ayuda1255 */
