<template>
  <div>
    <div class="container">
      <div class="row mt-5 col-md-12 m-2 p-2">
        <multiselect
          v-model="eventTypeValue"
          :options="eventType"
          tag-placeholder="Add this event type"
          :show-labels="false"
          placeholder="Event Type"
          :multiple="true"
          :taggable="true"
          @tag="addTag"
          class="col-md-4 m-1"
        >
        </multiselect>
        <multiselect
          v-model="cityValue"
          :options="city"
          :show-labels="false"
          placeholder="City"
          class="col-md-2 m-1"
        >
        </multiselect>
        <div class="col-md-3 m-1 customPadding">
          <b-form-datepicker
            v-model="dateValue"
            :min="minDate"
            :date-format-options="{
              year: 'numeric',
              month: 'short',
              day: '2-digit',
              weekday: 'short'
            }"
            reset-button
            placeholder="Choose a date"
            locale="en"
            class="ht"
          >
          </b-form-datepicker>
        </div>
      </div>
      <div v-if="dataLoaded">
        <div
          v-for="(data, index) in searchedDataJSON"
          :key="index"
          class="card customAdd"
        >
          <div class="row m-2 p-2 card-header">
            <div class="general col-md-8 col-sm-12 m-2 p-1">
              <h5>{{ data.title }}</h5>
            </div>
            <div class="col-md-4 col-sm-12 justify-content-end row">
              <div class="card small-desc m-1 p-1">
                <p class="center">{{ data.city }}</p>
              </div>
              <div v-show="data.eventType" class="card small-desc m-1 p-1">
                <p class="center">{{ data.eventType }}</p>
              </div>
              <div v-show="data.eventCategory" class="card small-desc m-1 p-1">
                <p class="center">{{ data.eventCategory }}</p>
              </div>
              <div>
                <a v-b-toggle :href="refHashIndex(index)" @click.prevent>
                  <img src="../assets/chevron-down.svg" class="expand" />
                </a>
              </div>
            </div>
          </div>
          <b-collapse :id="refIndex(index)">
            <div class="card-content">
              <div class="row mt-1 col-md-12 m-2 p-2">
                <div class="general col-md-12 col-sm-12">
                  <p>{{ data.description }}</p>
                  <a href="#">&nbsp;Read More</a>
                </div>
                <div v-show="data.artist" class="general col-md-12 col-sm-12">
                  <p>
                    <span>Artist(s):&nbsp;</span>
                    <span>{{ data.artist }}</span>
                  </p>
                </div>
                <div class="general col-md-12 col-sm-12">
                  <p>
                    <span>{{ data.startDate }}</span>
                    <br />
                    <span>{{ data.startTime }}</span>
                  </p>
                </div>
                <div class="general col-md-12 col-sm-12">
                  <a href="#">{{ data.venue }}</a>
                </div>
              </div>
            </div>
          </b-collapse>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Vue } from "vue-property-decorator";
import Multiselect from "vue-multiselect";
import { _ } from "vue-underscore";

export default {
  components: {
    Multiselect
  },
  data() {
    return {
      dataLoaded: false,
      eventTypeValue: null,
      prevEventTypeValue: null,
      eventType: [],
      cityValue: null,
      prevCityValue: null,
      city: [],
      dateValue: "",
      prevDateValue: "",
      minDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate()
      ),
      fetchAllDataJSON: [],
      searchedDataJSON: []
    };
  },
  mounted() {
    this.fetchAllData();
  },
  updated() {
    if (
      this.prevEventTypeValue !== this.eventTypeValue ||
      this.prevCityValue !== this.cityValue ||
      this.prevDateValue !== this.dateValue
    ) {
      this.isDataLoaded();
    }
  },
  methods: {
    addTag(newTag) {
      const tag = {
        name: newTag
      };
      this.options.push(tag);
      this.value.push(tag);
    },
    refHashIndex(index) {
      return "#collapsible-" + index.toString();
    },
    refIndex(index) {
      return "collapsible-" + index.toString();
    },
    fetchAllData() {
      Vue.axios
        .get("https://sheetdb.io/api/v1/z53elrxll214y", {
          params: { sheet: "Events | Production" }
        })
        .then(response => {
          this.fetchAllDataJSON = response.data;
          let temp = response.data;
          this.city = _.keys(
            _.countBy(temp, function(temp) {
              return temp["City"];
            })
          );
          this.city.sort();
          this.eventType = _.keys(
            _.countBy(temp, function(temp) {
              return temp["Event Type"];
            })
          );
          this.eventType.sort();
          temp = "";
        });
    },
    isDataLoaded() {
      this.searchedDataJSON = [];
      let tempJSON = [];
      this.dataLoaded = false;
      let dataFoundFlag = true;
      let nofilter = false;
      this.prevEventTypeValue = this.eventTypeValue;
      this.prevCityValue = this.cityValue;
      this.prevDateValue = this.dateValue;

      const tempEventType = this.eventTypeValue;
      const tempCity = this.cityValue;
      const tempDate = this.dateValue;
      this.fetchAllDataJSON.forEach(thisDataJSON => {
        dataFoundFlag = true;
        nofilter = true;
        if (
          tempEventType &&
          tempEventType !== null &&
          tempEventType.length > 0
        ) {
          dataFoundFlag = tempEventType.find(
            element => element === thisDataJSON["Event Type"]
          );
          nofilter = false;
        }
        if (tempCity !== null && tempCity !== "" && dataFoundFlag) {
          dataFoundFlag = thisDataJSON["City"] === tempCity ? true : false;
          nofilter = false;
        }
        if (tempDate !== null && tempDate !== "" && dataFoundFlag) {
          dataFoundFlag =
            thisDataJSON["Start Date"] === tempDate ? true : false;
          nofilter = false;
        }
        if (dataFoundFlag && !nofilter) {
          const tempObj = {
            artist: thisDataJSON["Artist(s)"],
            city: thisDataJSON["City"],
            description: thisDataJSON["Description"],
            endDate: thisDataJSON["End Date"],
            endTime: thisDataJSON["End Time"],
            entryFee: thisDataJSON["Entry Fee"],
            eventCategory: thisDataJSON["Event Category"],
            eventType: thisDataJSON["Event Type"],
            approxCost: thisDataJSON["How much does it cost?"],
            source: thisDataJSON["Please provide source"],
            registration: thisDataJSON["Register"],
            startDate: thisDataJSON["Start Date"],
            startTime: thisDataJSON["Start Time"],
            title: thisDataJSON["Title"],
            venue: thisDataJSON["Venue"]
          };
          tempJSON.push(tempObj);
        }
      });
      this.searchedDataJSON = tempJSON;
      tempJSON = [];
      this.dataLoaded = true;
    }
  }
};
</script>

<style src="vue-multiselect/dist/vue-multiselect.min.css"></style>

<style scoped>
.html {
  overflow-y: scroll !important;
}
.ht {
  height: 40px !important;
}
.customPadding {
  padding-right: 15px !important;
  padding-left: 15px !important;
}
.customAdd {
  display: block;
  margin: 5px;
  height: auto;
  overflow-y: hidden;
  overflow-x: hidden;
  max-width: 100%;
}
.card .general {
  width: auto;
  height: auto;
  box-sizing: border-box;
  overflow-x: hidden;
  overflow-y: hidden;
  padding: 1rem;
  padding-top: 0;
}
.card .small-desc {
  width: fit-content;
  height: 30px;
  padding: 2px;
  overflow-y: hidden;
  border-color: black;
  background-color: #d3cdcd;
}
.expand {
  max-width: 20px !important;
  max-height: 20px !important;
}
</style>
